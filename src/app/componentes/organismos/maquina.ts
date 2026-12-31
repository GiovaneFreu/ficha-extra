import { LowerCasePipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jogo } from '../../modelos/jogo';
import { DescontoPipe } from '../../pipes/desconto.pipe';
import { ListaPipe } from '../../pipes/lista.pipe';
import { Capa } from '../atomos/capa';
import { Etiqueta } from '../atomos/etiqueta';
import { Preco } from '../atomos/preco';
import { BotaoSacola } from '../moleculas/botao-sacola';

/** Vitrine da loja: uma máquina de fliperama em que os botões trocam o jogo em destaque. */
@Component({
  selector: 'app-maquina',
  imports: [BotaoSacola, Capa, DescontoPipe, Etiqueta, ListaPipe, LowerCasePipe, Preco, RouterLink],
  templateUrl: './maquina.html',
  styleUrl: './maquina.css',
})
export class Maquina {
  readonly jogos = input.required<Jogo[]>();

  private readonly posicao = signal(0);
  protected readonly alavanca = signal<'centro' | 'esquerda' | 'direita'>('centro');
  protected readonly jogo = computed(() => this.jogos()[this.posicao()]);
  protected readonly numero = computed(() => this.posicao() + 1);

  protected trocar(passo: 1 | -1): void {
    const total = this.jogos().length;
    this.posicao.update((atual) => (atual + passo + total) % total);
    this.alavanca.set(passo === 1 ? 'direita' : 'esquerda');
    setTimeout(() => this.alavanca.set('centro'), 180);
  }
}
