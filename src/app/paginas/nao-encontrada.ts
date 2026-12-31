import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    <div class="area">
      <h1>Esta página não existe</h1>
      <p>O jogo pode ter saído da loja, ou o endereço foi digitado com algum erro.</p>
      <a class="botao" routerLink="/">Voltar para a loja</a>
    </div>
  `,
  styles: `
    div {
      padding-block: 4rem;
    }
    h1 {
      margin: 0;
      font: 400 clamp(2rem, 5vw, 3.5rem) / 1.05 var(--fonte-letreiro);
    }
    p {
      margin: 1rem 0 2rem;
    }
  `,
})
export class NaoEncontrada {}
