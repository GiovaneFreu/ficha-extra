import { Jogo } from '../modelos/jogo';
import { DescontoPipe } from './desconto.pipe';
import { ListaPipe } from './lista.pipe';
import { ReaisPipe } from './reais.pipe';

const comPreco = (preco: number, precoPromocional?: number) =>
  ({ preco, precoPromocional }) as Jogo;

describe('Pipes', () => {
  it('reais mostra centavos como dinheiro', () => {
    // O Intl usa espaço não separável depois do R$.
    expect(new ReaisPipe().transform(123990).replace(/\s/g, ' ')).toBe('R$ 1.239,90');
  });

  it('desconto calcula a porcentagem', () => {
    const pipe = new DescontoPipe();
    expect(pipe.transform(comPreco(5990, 3594))).toBe('-40%');
    expect(pipe.transform(comPreco(5990))).toBeNull();
    expect(pipe.transform(comPreco(5990, 5990))).toBeNull();
  });

  it('lista usa "e" antes do último item', () => {
    const pipe = new ListaPipe();
    expect(pipe.transform(['Celular'])).toBe('Celular');
    expect(pipe.transform(['Computador', 'Console', 'Celular'])).toBe(
      'Computador, Console e Celular',
    );
  });
});
