import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../features/auth/services/auth.service';
import { CartService } from '../../features/cart/services/cart.service';
import { isPlatformBrowser } from '@angular/common';
import { WishlistService } from '../../features/wishlist/services/wishlist.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  private readonly flowbiteService = inject(FlowbiteService);
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly router = inject(Router);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  numOfCartItems = computed(() => this.cartService.cartCount());
  wishlistCount = computed(() => this.wishlistService.wishListCount());
  isAccountMenuOpen = signal(false);
  toggleAccountMenu() {
    this.isAccountMenuOpen.update((value) => !value);
  }
  closeAccountMenu() {
    this.isAccountMenuOpen.set(false);
  }
  isLogged = computed(() => this.authService.isLogged());
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token')) {
        this.getCartNumber();
        this.getWishlistNumber();
      }
    }
  }
  signOut(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    this.authService.isLogged.set(false);
    this.router.navigate(['/login']);
    this.closeAccountMenu();
  }
  getCartNumber(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.cartCount.set(res.numOfCartItems);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getWishlistNumber(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistService.wishListCount.set(res.count);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
