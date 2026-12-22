import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModelName } from '../../components/model-name/model-name';
import { Reveal } from '../../directives/reveal';
import { Product, PRODUCTS } from '../products/products.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ModelName, Reveal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  featuredProducts: Product[] = PRODUCTS.filter((product) => product.featured);
  /** Motos del catálogo que no salen en la home */
  remaining = PRODUCTS.length - this.featuredProducts.length;
}
