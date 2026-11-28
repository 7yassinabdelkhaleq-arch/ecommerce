import { HttpClient } from '@angular/common/http';
import { inject, OnInit, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Service()
export class UserDataService {
  private readonly httpClient = inject(HttpClient);
  updateLoggedUserData(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `users/updateMe/`, data);
  }
  updateLoggedUserPassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `users/changeMyPassword`, data);
  }
}
