import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import dados from '../../public/dados/jogos.json';
import { routes } from './app.routes';
import { Jogo } from './modelos/jogo';
import { JogosService } from './servicos/jogos.service';
import { SacolaService } from './servicos/sacola.service';

const JOGOS = dados as Jogo[];
const DESTAQUES = JOGOS.filter((jogo) => jogo.destaque);

beforeEach(() => {
  localStorage.clear();
  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes, withComponentInputBinding()),
      provideHttpClient(),
      provideHttpClientTesting(),
    ],
  });
});

async function carregarJogos() {
  const carga = TestBed.inject(JogosService).carregar();
  TestBed.inject(HttpTestingController).expectOne('dados/jogos.json').flush(JOGOS);
  await carga;
}

async function abrir(url: string) {
  await carregarJogos();
  const harness = await RouterTestingHarness.create(url);
  await harness.fixture.whenStable();
  return { harness, pagina: harness.routeNativeElement! };
}

describe('JogosService', () => {
  it('filtra por plataforma e promoção', async () => {
    await carregarJogos();
    const jogos = TestBed.inject(JogosService);
    expect(
      jogos.filtrar({ plataforma: 'Celular' }).every((j) => j.plataformas.includes('Celular')),
    ).toBe(true);
    expect(jogos.filtrar({ promocao: true }).map((j) => j.slug)).toEqual([
      'ultimo-bonde',
      'serra-abaixo',
      'ceu-de-pipa',
    ]);
  });

  it('ordena pelo preço com desconto, sem mexer no catálogo', async () => {
    await carregarJogos();
    const jogos = TestBed.inject(JogosService);
    const ordenados = jogos.filtrar({ ordem: 'menor-preco' });
    expect(ordenados.slice(0, 2).map((j) => j.slug)).toEqual(['ceu-de-pipa', 'serra-abaixo']);
    expect(jogos.jogos()).toEqual(JOGOS);
    expect(jogos.filtrar({ ordem: 'inexistente' })).toEqual(JOGOS);
  });

  it('permite tentar de novo depois de um erro', async () => {
    const jogos = TestBed.inject(JogosService);
    const carga = jogos.carregar();
    TestBed.inject(HttpTestingController)
      .expectOne('dados/jogos.json')
      .flush('', { status: 500, statusText: 'Erro' });
    await expect(carga).rejects.toBeTruthy();
    expect(jogos.estado()).toBe('erro');
    await carregarJogos();
    expect(jogos.estado()).toBe('pronto');
  });
});

describe('SacolaService', () => {
  it('soma os preços com desconto e não repete jogos', async () => {
    await carregarJogos();
    const sacola = TestBed.inject(SacolaService);
    sacola.adicionar('serra-abaixo');
    sacola.adicionar('serra-abaixo');
    sacola.adicionar('golzinho');
    expect(sacola.quantidade()).toBe(2);
    expect(sacola.total()).toBe(3594 + 3990);
    expect(sacola.economia()).toBe(5990 - 3594);
    sacola.remover('serra-abaixo');
    expect(sacola.total()).toBe(3990);
  });

  it('ignora conteúdo inválido salvo no navegador', async () => {
    localStorage.setItem('ficha-extra:sacola', '["golzinho", 7, "nao-existe", "golzinho"]');
    await carregarJogos();
    expect(TestBed.inject(SacolaService).quantidade()).toBe(1);
  });
});

describe('Páginas', () => {
  it('a máquina passa pelos destaques e volta ao começo', async () => {
    const { harness, pagina } = await abrir('/');
    const titulo = () => pagina.querySelector('app-maquina h2')?.textContent?.trim();
    const [anterior, proximo] = pagina.querySelectorAll<HTMLButtonElement>('.controles button');
    expect(titulo()).toBe(DESTAQUES[0].titulo);
    anterior.click();
    await harness.fixture.whenStable();
    expect(titulo()).toBe(DESTAQUES.at(-1)!.titulo);
    proximo.click();
    await harness.fixture.whenStable();
    expect(titulo()).toBe(DESTAQUES[0].titulo);
  });

  it('aplica os filtros que vêm na URL', async () => {
    const { pagina } = await abrir('/?plataforma=Celular&promocao=sim');
    expect(pagina.querySelectorAll('app-card-jogo').length).toBe(2);
    expect(pagina.querySelector('#titulo-catalogo')?.textContent).toContain('promoção');
  });

  it('abre o jogo pelo slug e mostra outros quatro', async () => {
    const { pagina } = await abrir('/jogos/orbita-baixa');
    expect(pagina.querySelector('h1')?.textContent).toContain('Órbita Baixa');
    expect(pagina.querySelectorAll('app-card-jogo').length).toBe(4);
  });

  it('mostra a página de erro quando o jogo não existe', async () => {
    const { pagina } = await abrir('/jogos/nao-existe');
    expect(pagina.querySelector('h1')?.textContent).toContain('Esta página não existe');
  });
});
