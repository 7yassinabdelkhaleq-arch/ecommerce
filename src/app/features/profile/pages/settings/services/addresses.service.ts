import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment.development';

@Service()
export class AddressesService {
  private readonly httpClient = inject(HttpClient);
  addAddress(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `addresses`, data);
  }
  removeAddress(addressId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `addresses/${addressId}`);
  }
  getSpecificAddress(addressId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `addresses/${addressId}`);
  }
  getLoggedUserAddresses(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `addresses`);
  }
}
