import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../interface/product';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'

})
export class Allproduct {
  http=inject(HttpClient);
  url='https://fakestoreapi.com/products';
  getAllProducts():Observable<Product[]>{
    return this.http.get<Product[]>(this.url);
  }
}
