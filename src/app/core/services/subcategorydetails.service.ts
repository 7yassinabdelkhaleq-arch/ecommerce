import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Service()
export class SubcategorydetailsService {
  private readonly httpClient = inject(HttpClient);
  getSubCategoryDetails(subId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?category=${subId}`);
  }
  getSpecificSubCategory(subId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `subcategories/${subId}`);
  }
}
