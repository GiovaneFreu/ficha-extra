import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Capa } from '../componentes/atomos/capa';
import { Preco } from '../componentes/atomos/preco';
import { ErroCarga } from '../componentes/moleculas/erro-carga';
import { ReaisPipe } from '../pipes/reais.pipe';
import { JogosService } from '../servicos/jogos.service';
import { SacolaService } from '../servicos/sacola.service';

@Component({
  selector: 'app-pagina-sacola',
  imports: [Capa, ErroCarga, Preco, ReaisPipe, RouterLink],
  templateUrl: './pagina-sacola.html',
  styleUrl: './pagina-sacola.css',
})
export class PaginaSacola {
  protected readonly jogos = inject(JogosService);
  protected readonly sacola = inject(SacolaService);
  protected readonly concluido = signal(false);

  constructor() {
    this.jogos.carregar().catch(() => undefined);
  }

  protected finalizar(): void {
    this.sacola.esvaziar();
    this.concluido.set(true);
  }
}
