import { Component } from '@angular/core';
import { Product, PRODUCTS } from './products.data';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-products',
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: Product[] = PRODUCTS;
}
