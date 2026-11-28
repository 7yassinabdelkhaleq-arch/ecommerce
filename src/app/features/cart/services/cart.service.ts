import { HttpClient } from '@angular/common/http';
import { inject, Service, PLATFORM_ID, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Service()
export class CartService {
  private readonly httpClient = inject(HttpClient);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  cartCount = signal(0);
  addProductToCart(productID: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `cart`, {
      productId: productID,
    });
  }
  updateCartProduct(productId: string, count: number): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `cart/${productId}`, {
      count: count,
    });
  }
  getLoggedUserCart(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `cart`);
  }
  removeSpecificCartItem(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `cart/${productId}`);
  }
  clearUserCart(): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `cart`);
  }
  createCashOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `orders/${cartId}`, {
      shippingAddress: { data },
    });
  }
  createCheckout(cartId: string, data: object): Observable<any> {
    if (!isPlatformBrowser(this.platformId)) {
      return throwError(() => new Error('Checkout can only be started in the browser.'));
    }
    const siteUrl = this.document.location.origin;
    const baseUrl = environment.baseUrl.replace(/\/+$/, '');
    const checkoutUrl =
      `${baseUrl}/orders/checkout-session/${encodeURIComponent(cartId)}` +
      `?url=${encodeURIComponent(siteUrl)}`;
    return this.httpClient.post(checkoutUrl, data);
  }
}
