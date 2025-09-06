import { Component, inject, signal } from '@angular/core';
import { Cart } from '../../services/cart';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-show-cart',
  imports: [CurrencyPipe],
  templateUrl: './show-cart.html',
  styleUrl: './show-cart.css'
})
export class ShowCart {
  cartService=inject(Cart);
  cartItems=this.cartService.cart;

}
