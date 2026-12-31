import { Component, input } from '@angular/core';

/** Capa do jogo. O título já aparece ao lado em texto, por isso a imagem é decorativa. */
@Component({
  selector: 'app-capa',
  template: `<img [src]="'capas/' + slug() + '.svg'" alt="" width="600" height="800" />`,
  styles: `
    :host {
      display: block;
      overflow: hidden;
      aspect-ratio: 3 / 4;
      background: var(--rejunte);
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
})
export class Capa {
  readonly slug = input.required<string>();
}
