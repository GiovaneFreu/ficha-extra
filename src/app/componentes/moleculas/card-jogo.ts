import { LowerCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jogo } from '../../modelos/jogo';
import { DescontoPipe } from '../../pipes/desconto.pipe';
import { ListaPipe } from '../../pipes/lista.pipe';
import { Capa } from '../atomos/capa';
import { Etiqueta } from '../atomos/etiqueta';
import { Preco } from '../atomos/preco';
import { BotaoSacola } from './botao-sacola';

@Component({
  selector: 'app-card-jogo',
  imports: [BotaoSacola, Capa, DescontoPipe, Etiqueta, ListaPipe, LowerCasePipe, Preco, RouterLink],
  templateUrl: './card-jogo.html',
  styleUrl: './card-jogo.css',
})
export class CardJogo {
  readonly jogo = input.required<Jogo>();
}
