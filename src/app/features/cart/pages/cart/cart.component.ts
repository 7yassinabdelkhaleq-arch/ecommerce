import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.interface';
import { RouterLink } from '@angular/router';
declare const Swal: any;

@Component({
  imports: [RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);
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
  deleteItem(id: string): void {
    if (typeof Swal === 'undefined') return;
    Swal.fire({
      title: 'Are you sure?',
      text: 'This item will be removed from your cart.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
    }).then((result: any) => {
      if (!result.isConfirmed) return;
      this.cartService.removeSpecificCartItem(id).subscribe({
        next: (res) => {
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Item removed from your cart',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
          this.cartDetails.set(res.data);
          this.numOfCartItems.set(res.numOfCartItems);
          this.cartService.cartCount.set(res.numOfCartItems);
        },
        error: (err: any) => {
          console.error(err);
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'error',
            title: 'Could not remove the item',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        },
      });
    });
  }
  updateProduct(id: string, count: number): void {
    this.cartService.updateCartProduct(id, count).subscribe({
      next: (res) => {
        console.log(res);
        this.getCartData();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  clearAllCart(): void {
    if (typeof Swal === 'undefined') return;
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will remove all items from your cart.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, clear it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      reverseButtons: true,
    }).then((result: any) => {
      if (!result.isConfirmed) return;
      this.cartService.clearUserCart().subscribe({
        next: () => {
          this.getCartData();
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Your cart has been cleared',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
          this.cartService.cartCount.set(0);
        },
        error: (err: any) => {
          console.error(err);
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'error',
            title: 'Could not clear your cart',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        },
      });
    });
  }
}
