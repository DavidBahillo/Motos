import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product, PRODUCTS } from '../products/products.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  featuredProducts: Product[] = PRODUCTS.filter((product) => product.featured);
}
