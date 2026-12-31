// O GitHub Pages só entrega arquivos que existem. Como as rotas são do Angular, este script
// cria uma cópia do index.html para cada página, já com o título e a descrição dela.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const PASTA = 'dist/ficha-extra/browser';
const NOME = 'Ficha Extra';
const modelo = readFileSync(`${PASTA}/index.html`, 'utf-8');
const dados = JSON.parse(readFileSync(`${PASTA}/dados/jogos.json`, 'utf-8'));

const escapar = (texto) =>
  texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function criar(rota, titulo, descricao) {
  const pagina = modelo
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapar(titulo)} | ${NOME}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      () => `<meta name="description" content="${escapar(descricao)}" />`,
    );
  if (!pagina.includes(escapar(descricao))) throw new Error(`Sem descrição em ${rota}`);
  mkdirSync(`${PASTA}/${rota}`, { recursive: true });
  writeFileSync(`${PASTA}/${rota}/index.html`, pagina);
}

for (const jogo of dados) criar(`jogos/${jogo.slug}`, jogo.titulo, jogo.chamada);
criar('sacola', 'Sacola', 'Os jogos que você escolheu na Ficha Extra.');

// Endereços que não existem abrem a página de erro do próprio site.
writeFileSync(`${PASTA}/404.html`, modelo);
