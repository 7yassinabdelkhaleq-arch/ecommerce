import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Wishlist } from '../../models/wishlist.interface';
import { isPlatformBrowser } from '@angular/common';
import { CartService } from '../../../cart/services/cart.service';
declare const Swal: any;

@Component({
  imports: [RouterLink],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  wishlistProducts = signal<Wishlist[]>([]);
  ngOnInit(): void {
    this.getLoggedUserWishlist();
  }
  getLoggedUserWishlist(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistService.wishListCount.set(res.count);
        this.wishlistProducts.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  addProduct(id: string): void {
    if (!isPlatformBrowser(this.pLATFORM_ID)) {
      return;
    }
    const token = localStorage.getItem('token');
    if (!token) {
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'warning',
        title: 'Please log in first',
        text: 'Log in before adding this product to your cart.',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      this.router.navigate(['/login']);
      return;
    }
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Product added to your cart',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        }
        this.cartService.cartCount.set(res.numOfCartItems);
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'error',
          title: 'Could not add the product',
          showConfirmButton: false,
          timer: 2500,
          timerProgressBar: true,
        });
      },
    });
  }
  removeFromWishlist(productId: string): void {
    Swal.fire({
      title: 'Remove this item?',
      text: 'This product will be removed from your Wishlist.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      reverseButtons: true,
    }).then((result: { isConfirmed: boolean }) => {
      if (!result.isConfirmed) {
        return;
      }
      this.wishlistService.removeProductFromWishlist(productId).subscribe({
        next: (res) => {
          if (res?.status !== 'success') {
            Swal.fire({
              toast: true,
              position: 'top-end',
              icon: 'error',
              title: res?.message || 'Could not remove the product',
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
            });
            return;
          }
          this.getLoggedUserWishlist();
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: res.message || 'Product removed from your Wishlist',
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
          });
        },
        error: (err) => {
          console.error('Remove from Wishlist error:', err);
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'error',
            title:
              err.error?.message ||
              err.message ||
              'Could not remove the product. Please try again.',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
          });
        },
      });
    });
  }
}
