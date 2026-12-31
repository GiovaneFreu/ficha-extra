import { Component, input } from '@angular/core';

@Component({
  selector: 'app-etiqueta',
  template: `<ng-content />`,
  styles: `
    :host {
      display: inline-block;
      padding: 0.3rem 0.6rem;
      font: 700 0.9375rem/1 var(--fonte-texto);
      color: var(--garrafa);
      background: var(--rejunte);
    }
    :host(.promocao) {
      color: #fff;
      background: var(--vermelho);
    }
  `,
  host: { '[class.promocao]': 'tipo() === "promocao"' },
})
export class Etiqueta {
  readonly tipo = input<'comum' | 'promocao'>('comum');
}
