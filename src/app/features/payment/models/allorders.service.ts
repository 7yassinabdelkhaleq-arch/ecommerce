import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Service()
export class AllordersService {
  private readonly httpClient = inject(HttpClient);
  getUserOrders(): Observable<any> {
    return this.httpClient.get(
      environment.baseUrl + `orders/user/${localStorage.getItem('userId')}`,
    );
  }
}
