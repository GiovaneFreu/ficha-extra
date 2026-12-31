import { Pipe, PipeTransform } from '@angular/core';

const formato = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

/** Junta os itens com vírgulas e "e": {{ ['a', 'b', 'c'] | lista }} vira "a, b e c" */
@Pipe({ name: 'lista' })
export class ListaPipe implements PipeTransform {
  transform(itens: string[]): string {
    return formato.format(itens);
  }
}
