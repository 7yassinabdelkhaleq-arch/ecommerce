import { Component, inject, input, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';
import { Cart } from '../../../cart/models/cart.interface';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-checkout',
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  checkoutForm = this.formBuilder.group({
    details: ['', [Validators.required, Validators.minLength(10)]],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?:01[0125]\d{8}|\+201[0125]\d{8}|00201[0125]\d{8})$/),
      ],
    ],
    city: ['', [Validators.required, Validators.minLength(2)]],
  });
  selectedPaymentMethod = signal('cash');
  loading = signal<boolean>(false);
  id = input<string>();
  msgError = signal('');
  numOfCartItems = signal(0);
  cartDetails = signal<Cart>({} as Cart);
  ngOnInit(): void {
    this.getCartData();
  }
  getCartData(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails.set(res.data);
        this.numOfCartItems.set(res.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  submitForm(e: Event): void {
    e.preventDefault();
    if (this.checkoutForm.valid) {
      if (this.selectedPaymentMethod() === 'cash') {
        this.loading.set(true);
        this.cartService.createCashOrder(this.id()!, this.checkoutForm.value).subscribe({
          next: (res) => {
            console.log(res);
            this.cartService.cartCount.set(0);
            this.router.navigate(['/allorders']);
          },
          error: (err) => {
            console.log(err);
            this.loading.set(false);
            this.msgError.set(err.error.message);
          },
          complete: () => {
            this.loading.set(false);
          },
        });
      } else {
        this.loading.set(true);
        this.cartService.createCheckout(this.id()!, this.checkoutForm.value).subscribe({
          next: (res) => {
            console.log(res);
            this.cartService.cartCount.set(0);
            window.open(res.session.url, '_self');
          },
          error: (err) => {
            console.log(err);
            this.msgError.set(err.error.message);
            this.loading.set(false);
          },
          complete: () => {
            this.loading.set(false);
          },
        });
      }
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}
