import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Jogo, Plataforma, precoAtual } from '../modelos/jogo';

export type EstadoCarga = 'carregando' | 'pronto' | 'erro';
export type Ordem = 'menor-preco' | 'maior-preco' | 'nome';

export interface Filtro {
  plataforma?: string;
  promocao?: boolean;
  ordem?: string;
}

const COMPARAR: Record<Ordem, (a: Jogo, b: Jogo) => number> = {
  'menor-preco': (a, b) => precoAtual(a) - precoAtual(b),
  'maior-preco': (a, b) => precoAtual(b) - precoAtual(a),
  nome: (a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'),
};

@Injectable({ providedIn: 'root' })
export class JogosService {
  private readonly http = inject(HttpClient);
  private requisicao?: Promise<Jogo[]>;

  private readonly _jogos = signal<Jogo[]>([]);
  private readonly _estado = signal<EstadoCarga>('carregando');

  readonly jogos = this._jogos.asReadonly();
  readonly estado = this._estado.asReadonly();
  readonly destaques = computed(() => this._jogos().filter((jogo) => jogo.destaque));
  readonly plataformas: Plataforma[] = ['Computador', 'Console', 'Celular'];

  /** Busca o catálogo uma única vez; as próximas chamadas reaproveitam a mesma resposta. */
  carregar(): Promise<Jogo[]> {
    this.requisicao ??= this.buscar();
    return this.requisicao;
  }

  porSlug(slug: string): Jogo | undefined {
    return this._jogos().find((jogo) => jogo.slug === slug);
  }

  filtrar({ plataforma, promocao, ordem }: Filtro): Jogo[] {
    const lista = this._jogos().filter(
      (jogo) =>
        (!plataforma || (jogo.plataformas as string[]).includes(plataforma)) &&
        (!promocao || jogo.precoPromocional !== undefined),
    );
    const comparar = COMPARAR[ordem as Ordem];
    return comparar ? lista.sort(comparar) : lista;
  }

  private async buscar(): Promise<Jogo[]> {
    this._estado.set('carregando');
    try {
      const jogos = await firstValueFrom(this.http.get<Jogo[]>('dados/jogos.json'));
      this._jogos.set(jogos);
      this._estado.set('pronto');
      return jogos;
    } catch (erro) {
      // Libera uma nova tentativa na próxima chamada de carregar().
      this.requisicao = undefined;
      this._estado.set('erro');
      throw erro;
    }
  }
}
