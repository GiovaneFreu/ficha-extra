import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { JogosService } from '../servicos/jogos.service';

/** Se o jogo não existe, a rota não combina e o roteador segue para a página "**". */
export const jogoExisteGuard: CanMatchFn = async (_rota, segmentos) => {
  const jogos = inject(JogosService);
  const slug = segmentos[1]?.path ?? '';
  try {
    await jogos.carregar();
    return jogos.porSlug(slug) !== undefined;
  } catch {
    // Falha de rede não é "jogo inexistente": a página mostra o erro e o botão de tentar de novo.
    return true;
  }
};
