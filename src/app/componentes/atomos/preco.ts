import { Component, computed, input } from '@angular/core';
import { Jogo, precoAtual } from '../../modelos/jogo';
import { ReaisPipe } from '../../pipes/reais.pipe';

@Component({
  selector: 'app-preco',
  imports: [ReaisPipe],
  template: `
    @if (jogo().precoPromocional !== undefined) {
      <s><span class="so-leitor">De </span>{{ jogo().preco | reais }}</s>
      <span class="so-leitor"> por </span>
    }
    <strong>{{ atual() | reais }}</strong>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0 0.5rem;
    }
    strong {
      font-size: 1.25em;
      font-weight: 800;
    }
    s {
      opacity: 0.8;
    }
  `,
})
export class Preco {
  readonly jogo = input.required<Jogo>();
  protected readonly atual = computed(() => precoAtual(this.jogo()));
}
