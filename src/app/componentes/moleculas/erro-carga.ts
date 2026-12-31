import { Component, inject } from '@angular/core';
import { JogosService } from '../../servicos/jogos.service';

@Component({
  selector: 'app-erro-carga',
  template: `
    <div class="area" role="alert">
      <h2>Os jogos não carregaram</h2>
      <p>Confira a conexão e tente de novo.</p>
      <button type="button" class="botao" (click)="tentar()">Tentar de novo</button>
    </div>
  `,
  styles: `
    div {
      padding-block: 4rem;
    }
    h2 {
      margin: 0;
      font: 400 clamp(1.5rem, 3.4vw, 2.25rem) / 1.1 var(--fonte-letreiro);
    }
    p {
      margin: 1rem 0 1.5rem;
    }
  `,
})
export class ErroCarga {
  private readonly jogos = inject(JogosService);

  protected tentar(): void {
    this.jogos.carregar().catch(() => undefined);
  }
}
