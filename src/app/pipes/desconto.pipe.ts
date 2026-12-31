import { Pipe, PipeTransform } from '@angular/core';
import { Jogo } from '../modelos/jogo';

/** Porcentagem de desconto do jogo, ou null quando ele não está em promoção. */
@Pipe({ name: 'desconto' })
export class DescontoPipe implements PipeTransform {
  transform({ preco, precoPromocional }: Jogo): string | null {
    if (precoPromocional === undefined || precoPromocional >= preco) return null;
    return `-${Math.round((1 - precoPromocional / preco) * 100)}%`;
  }
}
