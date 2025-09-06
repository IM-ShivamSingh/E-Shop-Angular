import { Injectable, signal } from '@angular/core';
import { Product } from '../interface/product';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  cart=signal<Product[]>([]);
  addToCart(product:Product){
    this.cart.set([...this.cart(),product]);
  }
  removeFromCart(id:number){
    let item=[...this.cart()];
    item.splice(id,1);
    this.cart.set(item);
  }
}
