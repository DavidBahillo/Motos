import { Component, computed, input } from '@angular/core';

/** Nombre de una moto con dos pesos: la gama en negra y la última palabra (cilindrada o versión) en fina. */
@Component({
  selector: 'app-model-name',
  template: `{{ range() }}&nbsp;<span class="t-light">{{ version() }}</span>`,
})
export class ModelName {
  readonly name = input.required<string>();

  private readonly cut = computed(() => this.name().lastIndexOf(' '));
  protected readonly range = computed(() => this.name().slice(0, Math.max(this.cut(), 0)));
  protected readonly version = computed(() => this.name().slice(this.cut() + 1));
}
