import { Injectable } from '@angular/core';
import { UserDto } from '../../models/user_model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http:HttpClient){

  }
  getusers():Observable<any>{
    return this.http.get('https://jsonplaceholder.typicode.com/users');
  }
}
