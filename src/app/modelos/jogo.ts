export type Plataforma = 'Computador' | 'Console' | 'Celular';

export interface Jogo {
  /** Identificador usado na URL (/jogos/<slug>) e no nome do arquivo da capa. */
  slug: string;
  titulo: string;
  genero: string;
  chamada: string;
  descricao: string;
  comoJoga: string[];
  plataformas: Plataforma[];
  /** Quantas pessoas podem jogar juntas. */
  jogadores: number;
  /** Valores em centavos, para não somar números quebrados. */
  preco: number;
  precoPromocional?: number;
  /** Aparece na máquina da página inicial. */
  destaque?: boolean;
}

/** O valor que a pessoa paga hoje. */
export function precoAtual(jogo: Jogo): number {
  return jogo.precoPromocional ?? jogo.preco;
}
