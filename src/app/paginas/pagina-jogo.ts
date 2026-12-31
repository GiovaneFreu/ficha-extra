import { Component, computed, inject, input } from '@angular/core';
import { Capa } from '../componentes/atomos/capa';
import { Etiqueta } from '../componentes/atomos/etiqueta';
import { Preco } from '../componentes/atomos/preco';
import { BotaoSacola } from '../componentes/moleculas/botao-sacola';
import { CardJogo } from '../componentes/moleculas/card-jogo';
import { ErroCarga } from '../componentes/moleculas/erro-carga';
import { DescontoPipe } from '../pipes/desconto.pipe';
import { ListaPipe } from '../pipes/lista.pipe';
import { JogosService } from '../servicos/jogos.service';

@Component({
  selector: 'app-pagina-jogo',
  imports: [BotaoSacola, Capa, CardJogo, DescontoPipe, ErroCarga, Etiqueta, ListaPipe, Preco],
  templateUrl: './pagina-jogo.html',
  styleUrl: './pagina-jogo.css',
})
export class PaginaJogo {
  private readonly jogos = inject(JogosService);

  /** Preenchido pelo roteador com o :slug da URL. */
  readonly slug = input.required<string>();

  protected readonly jogo = computed(() => this.jogos.porSlug(this.slug()));

  /** Os quatro jogos seguintes do catálogo, voltando ao começo quando a lista acaba. */
  protected readonly outros = computed(() => {
    const lista = this.jogos.jogos();
    const posicao = lista.findIndex((jogo) => jogo.slug === this.slug());
    return [...lista.slice(posicao + 1), ...lista.slice(0, posicao)].slice(0, 4);
  });
}
