import { isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { AddressesService } from '../settings/services/addresses.service';
declare const Swal: any;
interface Address {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

@Component({
  selector: 'app-addresses',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './addresses.component.html',
})
export class AddressesComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly addressesService = inject(AddressesService);
  private readonly fb = inject(FormBuilder).nonNullable;
  addresses = signal<Address[]>([]);
  addressesLoading = signal(false);
  savingAddress = signal(false);
  isAddAddressOpen = signal(false);
  messageError = signal('');
  addressForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    details: ['', [Validators.required, Validators.minLength(5)]],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?:01[0125]\d{8}|\+201[0125]\d{8}|00201[0125]\d{8})$/),
      ],
    ],
    city: ['', [Validators.required]],
  });
  ngOnInit(): void {
    this.loadAddresses();
  }
  openAddAddress(): void {
    this.messageError.set('');
    this.addressForm.reset();
    this.isAddAddressOpen.set(true);
  }
  closeAddAddress(): void {
    if (this.savingAddress()) {
      return;
    }
    this.isAddAddressOpen.set(false);
    this.messageError.set('');
  }
  loadAddresses(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.addressesLoading.set(true);
    this.messageError.set('');
    this.addressesService
      .getLoggedUserAddresses()
      .pipe(finalize(() => this.addressesLoading.set(false)))
      .subscribe({
        next: (res: any) => {
          this.addresses.set(this.extractAddressList(res));
        },
        error: (error: HttpErrorResponse) => {
          console.error('Could not load addresses:', error);
          this.messageError.set(
            error.error?.message || error.message || 'Could not load your addresses.',
          );
        },
      });
  }
  submitAddress(event: Event): void {
    event.preventDefault();
    this.messageError.set('');
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }
    this.savingAddress.set(true);
    const payload = this.addressForm.getRawValue();
    this.addressesService
      .addAddress(payload)
      .pipe(finalize(() => this.savingAddress.set(false)))
      .subscribe({
        next: (res: any) => {
          this.isAddAddressOpen.set(false);
          this.addressForm.reset();
          this.loadAddresses();
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: res?.message || 'Address added successfully',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        },
        error: (error: HttpErrorResponse) => {
          console.error('Could not add address:', error);
          this.messageError.set(
            error.error?.message ||
              error.error?.errors?.[0]?.message ||
              error.message ||
              'Could not add the address. Please try again.',
          );
        },
      });
  }
  private extractAddressList(res: any): Address[] {
    if (Array.isArray(res?.data)) {
      return res.data;
    }
    if (Array.isArray(res?.data?.data)) {
      return res.data.data;
    }
    if (Array.isArray(res?.addresses)) {
      return res.addresses;
    }
    return [];
  }
  deletingAddressId = signal<string | null>(null);
  deleteAddress(address: Address): void {
    if (!isPlatformBrowser(this.platformId) || this.deletingAddressId()) {
      return;
    }
    Swal.fire({
      title: 'Delete this address?',
      text: 'This address will be removed from your saved addresses.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      reverseButtons: true,
    }).then((result: { isConfirmed: boolean }) => {
      if (!result.isConfirmed) {
        return;
      }
      this.deletingAddressId.set(address._id);
      this.addressesService
        .removeAddress(address._id)
        .pipe(finalize(() => this.deletingAddressId.set(null)))
        .subscribe({
          next: (res: any) => {
            this.addresses.update((current) => current.filter((item) => item._id !== address._id));
            Swal.fire({
              toast: true,
              position: 'top-end',
              icon: 'success',
              title: res?.message || 'Address deleted successfully',
              showConfirmButton: false,
              timer: 2500,
              timerProgressBar: true,
            });
          },
          error: (error: HttpErrorResponse) => {
            console.error('Could not delete address:', error);
            Swal.fire({
              toast: true,
              position: 'top-end',
              icon: 'error',
              title:
                error.error?.message ||
                error.message ||
                'Could not delete the address. Please try again.',
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
            });
          },
        });
    });
  }
}
