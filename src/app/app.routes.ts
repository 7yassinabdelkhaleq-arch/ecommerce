import { Routes } from '@angular/router';
import { loggedGuard } from './core/guard/logged-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/home/home.component').then((m) => m.HomeComponent),
    title: 'FreshCart',
    pathMatch: 'full',
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/pages/shop/shop.component').then((m) => m.ShopComponent),
    title: 'home',
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/pages/brands/brands.component').then((m) => m.BrandsComponent),
    title: 'home',
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/pages/categories/categories.component').then(
        (m) => m.CategoriesComponent,
      ),
    title: 'home',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login.component').then((m) => m.LoginComponent),
    title: 'home',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/pages/register/register.component').then((m) => m.RegisterComponent),
    title: 'home',
  },
  {
    path: 'cart',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/cart/pages/cart/cart.component').then((m) => m.CartComponent),
    title: 'home',
  },
  {
    path: 'wishlist',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/wishlist/pages/wishlist/wishlist.component').then(
        (m) => m.WishlistComponent,
      ),
    title: 'home',
  },
  {
    path: 'forget',
    loadComponent: () =>
      import('./features/auth/pages/forgetpassword/forgetpassword.component').then(
        (m) => m.ForgetpasswordComponent,
      ),
    title: 'home',
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/profile/profile.component').then((m) => m.ProfileComponent),
    children: [
      {
        path: '',
        redirectTo: 'addresses',
        pathMatch: 'full',
      },
      {
        path: 'addresses',
        loadComponent: () =>
          import('./features/profile/pages/addresses/addresses.component').then(
            (m) => m.AddressesComponent,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/profile/pages/settings/settings.component').then(
            (m) => m.SettingsComponent,
          ),
      },
    ],
  },
  {
    path: 'checkout/:id',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/payment/pages/checkout/checkout.component').then(
        (m) => m.CheckoutComponent,
      ),
  },
  {
    path: 'allorders',
    canActivate: [loggedGuard],
    loadComponent: () =>
      import('./features/payment/pages/orders/orders.component').then((m) => m.OrdersComponent),
  },
  {
    path: 'shop/:id/:slug',
    loadComponent: () =>
      import('./features/shop/pages/shop-details/shop-details.component').then(
        (m) => m.ShopDetailsComponent,
      ),
  },
  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./features/categories/pages/categories-details/categories-details/categories-details.component').then(
        (m) => m.CategoriesDetailsComponent,
      ),
  },
  {
    path: 'subcategory/:id',
    loadComponent: () =>
      import('./features/categories/pages/subcategorydetails/subcategorydetails.component').then(
        (m) => m.SubcategorydetailsComponent,
      ),
  },
  {
    path: 'brand/:id/:slug',
    loadComponent: () =>
      import('./features/brands/pages/brand-details/brand-details.component').then(
        (m) => m.BrandDetailsComponent,
      ),
    title: 'home',
  },
  {
    path: 'notFound',
    loadComponent: () =>
      import('./features/notfound/notfound/notfound.component').then((m) => m.NotfoundComponent),
    title: 'notFound',
  },
  {
    path: '**',
    redirectTo: 'notFound',
    pathMatch: 'full',
  },
];
