import { Component } from '@angular/core';

@Component({
  selector: 'app-rodape',
  template: `
    <footer>
      <div class="area">
        <p>A Ficha Extra é uma loja de demonstração: os jogos são inventados e nada é cobrado.</p>
        <p>
          Feita em Angular por <a href="https://github.com/GiovaneFreu">Giovane Fréu</a>, como
          projeto do bootcamp Deal Spring Boot e Angular, da DIO.
        </p>
      </div>
    </footer>
  `,
  styles: `
    footer {
      margin-top: 5rem;
      padding-block: 2rem;
      color: #fff;
      background: var(--garrafa);
    }
    p {
      margin: 0;
    }
    p + p {
      margin-top: 0.5rem;
    }
  `,
})
export class Rodape {}
