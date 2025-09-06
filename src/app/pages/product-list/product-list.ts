
import { Component, inject, signal } from '@angular/core';
import { Product } from '../../interface/product';
import { ProductCard } from './product-card/product-card';
import { Allproduct } from '../../services/allproduct';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard,AsyncPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  productservice=inject(Allproduct);
  products=this.productservice.getAllProducts();
  //   products: Product[] = [
  // {
  //   id: 1,
  //   title: 'Wireless Headphones',
  //   price: 100,
  //   description: 'Lightweight wireless headphones with crystal-clear sound and up to 20 hours of battery life. Perfect for travel and daily use.',
  //   image: 'https://picsum.photos/id/1011/400/300',
  //   stock: 25
  // },
  // {
  //   id: 2,
  //   title: 'Smartwatch',
  //   price: 200,
  //   description: 'Stay connected on the go with this sleek smartwatch. Track your fitness, monitor your heart rate, and get instant notifications.',
  //   image: 'https://picsum.photos/id/1012/400/300',
  //   stock: 15
  // },
  // {
  //   id: 3,
  //   title: 'Bluetooth Speaker',
  //   price: 300,
  //   description: 'Compact Bluetooth speaker with deep bass, waterproof design, and 12 hours of playtime. Great for parties indoors or outdoors.',
  //   image: 'https://picsum.photos/id/1015/400/300',
  //   stock: 30
  // },
  // {
  //   id: 4,
  //   title: 'DSLR Camera',
  //   price: 400,
  //   description: 'Capture stunning photos with this entry-level DSLR camera. Features a 24MP sensor, fast autofocus, and full HD video recording.',
  //   image: 'https://picsum.photos/id/1020/400/300',
  //   stock: 10
  // },
  // {
  //   id: 5,
  //   title: 'Gaming Laptop',
  //   price: 500,
  //   description: 'High-performance gaming laptop with Intel i7 processor, 16GB RAM, and NVIDIA graphics. Smooth gameplay and multitasking guaranteed.',
  //   image: 'https://picsum.photos/id/1024/400/300',
  //   stock: 5
  // },
  // {
  //   id: 6,
  //   title: 'Fitness Tracker',
  //   price: 120,
  //   description: 'Track your daily activity, sleep, and heart rate with this sleek fitness tracker. Lightweight and waterproof for everyday use.',
  //   image: 'https://picsum.photos/id/1033/400/300', // related to fitness/wearables
  //   stock: 0
  // }
//];

}
