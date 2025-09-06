import { Routes } from '@angular/router';
import { ProductList } from './pages/product-list/product-list';
import { ShowCart } from './pages/show-cart/show-cart';

export const routes: Routes = [
    {path:'',pathMatch:'full',component:ProductList},
    {path:'cart',component:ShowCart}
];
