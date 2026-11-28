import { Component, inject, OnInit, signal, computed, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ShopService } from '../../../../core/services/shop.service';
import { Product } from '../../../../core/models/product.interface';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
type StarType = 'full' | 'half' | 'empty';
declare const Swal: any;

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-shop-details',
  styleUrl: './shop-details.component.css',
  templateUrl: './shop-details.component.html',
})
export class ShopDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  product = signal<Product>({} as Product);
  ngOnInit(): void {
    this.getId();
  }
  getId(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.getProductDetails(params.get('id')!);
    });
  }
  getProductDetails(id: string): void {
    this.shopService.getSingleProduct(id).subscribe({
      next: (res) => {
        console.log(res.data);
        this.product.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  selectedImage = signal<string | null>(null);
  galleryImages = computed(() => {
    const p = this.product();
    return [...new Set([p.imageCover, ...(p.images ?? [])].filter((img): img is string => !!img))];
  });
  mainImage = computed(() => this.selectedImage() ?? this.galleryImages()[0] ?? '');
  selectImage(img: string): void {
    this.selectedImage.set(img);
  }
  uniqueImages = computed(() => {
    const images = this.product().images ?? [];
    return [...new Set(images.map((img) => img.trim()).filter((img) => img.length > 0))];
  });
  stars = computed(() => {
    const rating = Math.max(0, Math.min(5, Number(this.product().ratingsAverage) || 0));
    const roundedRating = Math.round(rating * 2) / 2;
    const fullStars = Math.floor(roundedRating);
    const hasHalfStar = roundedRating - fullStars === 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    return [
      ...Array(fullStars).fill('full'),
      ...(hasHalfStar ? ['half'] : []),
      ...Array(emptyStars).fill('empty'),
    ];
  });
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
