import { Component, input } from '@angular/core';

/**
 * Logotipo de Carrión Motor: símbolo de curva de carretera + logotipo tipográfico.
 * tone="light" se usa sobre fondos oscuros (header, footer).
 */
@Component({
  selector: 'app-logo',
  template: `
    <span class="logo" [class.logo--light]="tone() === 'light'">
      <svg class="logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <path class="logo__road" d="M47.6 16.4A22 22 0 1 0 47.6 47.6" />
        <path class="logo__line" d="M47.6 16.4A22 22 0 1 0 47.6 47.6" />
      </svg>
      <span class="logo__type">
        <span class="logo__name">Carrión</span>
        <span class="logo__sub">Motor</span>
      </span>
    </span>
  `,
  styles: `
    :host { display: inline-flex; }
    .logo {
      --road: var(--asfalto);
      --line: var(--senal);
      --ink: var(--asfalto);
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--ink);
      line-height: 1;
    }
    .logo--light { --road: var(--senal); --line: var(--asfalto); --ink: var(--blanco); }
    .logo__mark { width: 2.5rem; height: 2.5rem; flex: none; }
    .logo__road { fill: none; stroke: var(--road); stroke-width: 13; }
    .logo__line { fill: none; stroke: var(--line); stroke-width: 2.4; stroke-dasharray: 5 4.5; }
    .logo__type { display: flex; flex-direction: column; font-family: var(--font-display); }
    .logo__name { font-size: 1.6rem; font-weight: 800; letter-spacing: 0.01em; text-transform: uppercase; }
    .logo__sub { font-size: 0.95rem; font-weight: 500; letter-spacing: 0.32em; text-transform: uppercase; margin-top: 0.1rem; }
  `,
})
export class Logo {
  readonly tone = input<'light' | 'dark'>('dark');
}
