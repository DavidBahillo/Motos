import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../pages/products/products.data';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  template: `
    @let p = product();
    <article class="card">
      <div class="moto-frame card__media">
        <img [src]="p.image" [alt]="p.alt" width="1600" height="1067" loading="lazy" />
        @if (p.badge) {
          <span class="badge card__badge">{{ p.badge }}</span>
        }
      </div>
      <div class="card__body">
        <p class="card__type">{{ p.category }}</p>
        <h3 class="card__name">{{ p.name }}</h3>
        <p class="card__desc">{{ p.description }}</p>
        <div class="card__foot">
          <span class="card__price">{{ p.price }}</span>
          <a class="btn btn--dark" [routerLink]="['/productos', p.id]">Ver ficha</a>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .card {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--blanco);
      border: 1px solid var(--linea);
      border-radius: var(--radius-card);
      overflow: hidden;
    }
    .card__media { position: relative; }
    .card__badge { position: absolute; top: 0.75rem; left: 0.75rem; }
    .card__body {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: 1.25rem 1.25rem 1.5rem;
    }
    .card__type { margin: 0 0 0.25rem; color: var(--gris); font-size: var(--t-xs); }
    .card__name { font-size: var(--t-l); font-weight: 800; margin: 0 0 0.5rem; }
    .card__desc { color: var(--gris); margin: 0 0 1.25rem; flex: 1; }
    .card__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--linea);
    }
    .card__price {
      font-family: var(--font-display);
      font-size: var(--t-xl);
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
}
