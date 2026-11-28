import { Component, inject, input, PLATFORM_ID } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { Router, RouterLink } from '@angular/router';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { CartService } from '../../../features/cart/services/cart.service';
import { WishlistService } from '../../../features/wishlist/services/wishlist.service';
type StarType = 'full' | 'half' | 'empty';
declare const Swal: any;

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-card',
  styleUrl: './card.component.css',
  templateUrl: './card.component.html',
})
export class CardComponent {
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  product = input.required<Product>();
  getStars(rating: number): StarType[] {
    const value = Math.max(0, Math.min(5, Number(rating) || 0));
    const full = Math.floor(value);
    const half = value - full >= 0.5 ? 1 : 0;
    return [
      ...Array<StarType>(full).fill('full'),
      ...(half ? (['half'] as StarType[]) : []),
      ...Array<StarType>(5 - full - half).fill('empty'),
    ];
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
  addProductToWishlist(id: string): void {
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
        text: 'Log in before adding this product to your Wishlist.',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      this.router.navigate(['/login']);
      return;
    }
    this.wishlistService.addProductToWishlist(id).subscribe({
      next: (res) => {
        console.log(res);
        if (res?.status !== 'success') {
          return;
        }
        if (Array.isArray(res.data)) {
          this.wishlistService.wishListCount.set(res.data.length);
        }
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Product added to your Wishlist',
          showConfirmButton: false,
          timer: 2500,
          timerProgressBar: true,
        });
        this.wishlistService.wishListCount.set(res.data.length);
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
}
