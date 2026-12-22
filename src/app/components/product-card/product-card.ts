import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModelName } from '../model-name/model-name';
import { Reveal } from '../../directives/reveal';
import { Product } from '../../pages/products/products.data';

/**
 * Tarjeta de moto del catálogo: la moto recortada (sin fondo) queda medio
 * metida en el bloque de información, sin caja alrededor de la imagen.
 * Al verse, sube el bloque de información y la moto entra rodando encima.
 */
@Component({
  selector: 'app-product-card',
  imports: [RouterLink, ModelName, Reveal],
  template: `
    @let p = product();
    <article class="card" appReveal>
      <div class="card__media" data-reveal="left">
        <img
          [src]="p.cutout ?? p.image"
          [alt]="p.cutoutAlt ?? p.alt"
          loading="lazy"
        />
      </div>
      <div class="card__body" data-reveal="up">
        <p class="card__type">
          {{ p.category }}
          @if (p.badge) {
            <span class="badge">{{ p.badge }}</span>
          }
        </p>
        <h3 class="card__name"><app-model-name [name]="p.name" /></h3>
        <p class="card__desc">{{ p.description }}</p>
        <div class="card__foot">
          <span class="card__price">{{ p.price }}</span>
          <a class="btn btn--primary card__link" [routerLink]="['/productos', p.id]">
            Ver más
            <svg class="icon btn__arrow btn__arrow--right" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .card {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      cursor: pointer;
    }
    /* El enlace de «Ver más» se extiende a toda la tarjeta: se pinche donde se pinche, abre la ficha */
    .card__link { padding: 0 1.1rem; }
    .card__link::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 2;
    }
    /* La moto se apoya sobre el bloque de información y se mete en él */
    .card__media {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      height: 220px;
      margin-bottom: -5.5rem;
      padding: 0 1.25rem;
      --reveal-x: 220px;
      --reveal-delay: 0.3s;
    }
    .card__media img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.3s ease;
    }
    .card:hover .card__media img { transform: translateY(-6px); }
    .card__body {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: 6.5rem 1.5rem 1.5rem;
      background: var(--surface);
      border-top: 3px solid var(--senal);
    }
    .card__type {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin: 0 0 0.25rem;
      color: var(--senal);
      font-family: var(--font);
      font-size: var(--t-s);
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .card__name {
      margin: 0 0 0.5rem;
      font-size: var(--t-l);
      font-weight: 800;
      line-height: 1.05;
      text-transform: uppercase;
    }
    .card__desc { color: var(--text-muted); margin: 0 0 1.25rem; flex: 1; }
    .card__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }
    .card__price {
      font-family: var(--font);
      font-size: var(--t-xl);
      font-weight: 800;
      font-stretch: 85%;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      color: var(--text);
    }
    @media (max-width: 360px) {
      .card__body { padding-left: 1rem; padding-right: 1rem; }
      .card__price { font-size: 1.7rem; }
    }
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
}
