import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product, PRODUCTS } from '../products/products.data';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  featuredProducts: Product[] = PRODUCTS.filter((product) => product.featured);
}
