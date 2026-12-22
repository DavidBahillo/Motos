import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/**
 * Lanza las animaciones de entrada de un bloque la primera vez que se ve en pantalla.
 *
 * Se pone en el contenedor, que no se mueve; los hijos que entran llevan
 * `data-reveal="left | right | up | wipe"` (el lado desde el que vienen) y,
 * si hace falta, `--reveal-delay`. Las animaciones están en styles.css.
 */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal', '[class.is-visible]': 'visible()' },
})
export class Reveal {
  protected readonly visible = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.visible.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.35 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
