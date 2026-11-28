import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { UserDataService } from '../../services/user-data.service';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
declare const Swal: any;

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-settings',
  styleUrl: './settings.component.css',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly userDataService = inject(UserDataService);
  loading = signal(false);
  messageError = signal('');
  private readonly fb = inject(FormBuilder);
  ngOnInit(): void {}
  isEditProfileOpen = signal(false);
  openEditProfile(): void {
    this.messageError.set('');
    this.updateProfileForm.reset({
      name: this.userData.name ?? '',
      email: this.userData.email ?? '',
      phone: this.userData.phone ?? '',
    });
    this.isEditProfileOpen.set(true);
  }
  closeEditProfile(): void {
    if (!this.loading()) {
      this.isEditProfileOpen.set(false);
    }
  }
  userData = JSON.parse(localStorage.getItem('user')!);
  userId = localStorage.getItem('userId');
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  updateProfileForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?:01[0125]\d{8}|\+201[0125]\d{8}|00201[0125]\d{8})$/),
      ],
    ],
  });
  submitForm(event: Event): void {
    event.preventDefault();
    this.messageError.set('');
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.updateProfileForm.invalid) {
      this.updateProfileForm.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    const formData = this.updateProfileForm.getRawValue();
    this.userDataService
      .updateLoggedUserData(formData)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          if (!res?.user) {
            this.messageError.set('The updated user data was not returned.');
            return;
          }
          const updatedUser = {
            ...this.userData,
            ...formData,
            ...res.user,
            phone: res.user.phone ?? formData.phone,
          };
          this.userData = updatedUser;
          try {
            localStorage.setItem('user', JSON.stringify(updatedUser));
          } catch (error) {
            console.error('Could not save the updated user to localStorage:', error);
            this.messageError.set(
              'Your profile was updated, but it could not be saved in this browser.',
            );
          }
          this.isEditProfileOpen.set(false);
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Profile updated successfully',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        },
        error: (err: HttpErrorResponse) => {
          this.messageError.set(
            err.error?.message ||
              err.error?.errors?.[0]?.message ||
              err.message ||
              'Something went wrong. Please try again.',
          );
        },
      });
  }
  changePasswordLoading = signal(false);
  passwordMessageError = signal('');
  private readonly passwordsMatchValidator: ValidatorFn = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const rePassword = control.get('rePassword')?.value;
    if (!password || !rePassword) {
      return null;
    }
    return password === rePassword ? null : { passwordMismatch: true };
  };
  changePasswordForm = this.fb.group(
    {
      currentPassword: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rePassword: ['', [Validators.required]],
    },
    { validators: this.passwordsMatchValidator },
  );
  submitPasswordChange(event: Event): void {
    event.preventDefault();
    this.passwordMessageError.set('');
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      return;
    }
    this.changePasswordLoading.set(true);
    const formValue = this.changePasswordForm.getRawValue();
    const payload = {
      currentPassword: formValue.currentPassword,
      password: formValue.password,
      rePassword: formValue.rePassword,
    };
    this.userDataService
      .updateLoggedUserPassword(payload)
      .pipe(finalize(() => this.changePasswordLoading.set(false)))
      .subscribe({
        next: () => {
          this.changePasswordForm.reset();
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Password changed successfully',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        },
        error: (err: HttpErrorResponse) => {
          this.passwordMessageError.set(
            err.error?.message ||
              err.error?.errors?.[0]?.message ||
              err.message ||
              'Could not change your password. Please try again.',
          );
        },
      });
  }
}
