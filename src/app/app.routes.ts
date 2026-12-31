import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { jogoExisteGuard } from './guards/jogo-existe.guard';
import { JogosService } from './servicos/jogos.service';

const NOME = 'Ficha Extra';

const tituloDoJogo: ResolveFn<string> = (rota) => {
  const jogo = inject(JogosService).porSlug(rota.paramMap.get('slug') ?? '');
  return jogo ? `${jogo.titulo} | ${NOME}` : NOME;
};

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: `${NOME}, loja de jogos`,
    loadComponent: () => import('./paginas/inicio').then((m) => m.Inicio),
  },
  {
    path: 'jogos/:slug',
    canMatch: [jogoExisteGuard],
    title: tituloDoJogo,
    loadComponent: () => import('./paginas/pagina-jogo').then((m) => m.PaginaJogo),
  },
  {
    path: 'sacola',
    title: `Sacola | ${NOME}`,
    loadComponent: () => import('./paginas/pagina-sacola').then((m) => m.PaginaSacola),
  },
  {
    path: '**',
    title: `Página não encontrada | ${NOME}`,
    loadComponent: () => import('./paginas/nao-encontrada').then((m) => m.NaoEncontrada),
  },
];
