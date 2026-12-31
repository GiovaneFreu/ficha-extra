import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './componentes/organismos/menu';
import { Rodape } from './componentes/organismos/rodape';
import { JogosService } from './servicos/jogos.service';

@Component({
  selector: 'app-root',
  imports: [Menu, Rodape, RouterOutlet],
  template: `
    <app-menu />
    <main id="conteudo" tabindex="-1"><router-outlet /></main>
    <app-rodape />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }
    main {
      flex: 1;
      outline: none;
    }
  `,
})
export class App {
  constructor() {
    // O menu mostra a quantidade da sacola em todas as páginas, então o catálogo carrega já aqui.
    inject(JogosService)
      .carregar()
      .catch(() => undefined);
  }
}
