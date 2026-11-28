import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Service()
export class CategoriesSerService {
  private readonly httpClient = inject(HttpClient);
  getAllCategories(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories`);
  }
  getSpecificCategory(cateId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories/${cateId}`);
  }
  getAllSubCategoriesOnCategory(cateId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories/${cateId}/subcategories`);
  }
  getSpecificSubCategory(subId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `subcategories/${subId}`);
  }
  getSubCategoryData(subId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?subcategory=${subId}`);
  }
}
