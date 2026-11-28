import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Service()
export class WishlistService {
  private readonly httpClient = inject(HttpClient);
  wishListCount = signal(0);
  addProductToWishlist(productID: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `wishlist`, {
      productId: productID,
    });
  }
  removeProductFromWishlist(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `wishlist/${productId}`);
  }
  getLoggedUserWishlist(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `wishlist`);
  }
}
