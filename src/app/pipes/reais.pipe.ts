import { Pipe, PipeTransform } from '@angular/core';

const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Mostra centavos como dinheiro: {{ 3990 | reais }} vira R$ 39,90 */
@Pipe({ name: 'reais' })
export class ReaisPipe implements PipeTransform {
  transform(centavos: number): string {
    return formato.format(centavos / 100);
  }
}
