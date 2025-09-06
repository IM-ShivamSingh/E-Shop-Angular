import { Component, inject, Input, input } from '@angular/core';
import { Product } from '../../../interface/product';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { PrimaryButton } from '../../../component/primary-button/primary-button';
import { Cart } from '../../../services/cart';


@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, PrimaryButton,CommonModule ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  cartService=inject(Cart);
    @Input() product!: Product;
    isExpanded = false;
    

    toggleDescription() {
      this.isExpanded = !this.isExpanded;
    }
}
