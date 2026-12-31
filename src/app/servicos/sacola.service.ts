import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Jogo, precoAtual } from '../modelos/jogo';
import { JogosService } from './jogos.service';

const CHAVE = 'ficha-extra:sacola';

@Injectable({ providedIn: 'root' })
export class SacolaService {
  private readonly jogos = inject(JogosService);

  /** Guarda só os slugs. Os preços sempre vêm do catálogo, para não ficarem velhos. */
  private readonly slugs = signal<string[]>(this.ler());

  readonly itens = computed(() =>
    this.slugs()
      .map((slug) => this.jogos.porSlug(slug))
      .filter((jogo): jogo is Jogo => jogo !== undefined),
  );
  readonly quantidade = computed(() => this.itens().length);
  readonly total = computed(() => this.itens().reduce((soma, jogo) => soma + precoAtual(jogo), 0));
  readonly economia = computed(() =>
    this.itens().reduce((soma, jogo) => soma + jogo.preco - precoAtual(jogo), 0),
  );

  constructor() {
    effect(() => {
      const conteudo = JSON.stringify(this.slugs());
      try {
        localStorage.setItem(CHAVE, conteudo);
      } catch {
        // Sem armazenamento disponível, a sacola vale só para esta visita.
      }
    });
  }

  tem(slug: string): boolean {
    return this.slugs().includes(slug);
  }

  adicionar(slug: string): void {
    this.slugs.update((atual) => (atual.includes(slug) ? atual : [...atual, slug]));
  }

  remover(slug: string): void {
    this.slugs.update((atual) => atual.filter((item) => item !== slug));
  }

  esvaziar(): void {
    this.slugs.set([]);
  }

  private ler(): string[] {
    try {
      const salvo: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
      return Array.isArray(salvo)
        ? [...new Set(salvo.filter((item): item is string => typeof item === 'string'))]
        : [];
    } catch {
      return [];
    }
  }
}
