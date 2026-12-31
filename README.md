# Ficha Extra

**[Abrir a loja](https://giovanefreu.github.io/ficha-extra/)**

Loja de jogos de demonstração, feita em Angular. A vitrine é uma máquina de fliperama: os botões do painel trocam o jogo em destaque.

Projeto feito para o desafio "Recriando a Interface da PlayStation Store com Angular", do bootcamp Deal Spring Boot e Angular, da [DIO](https://www.dio.me/). Em vez de copiar a loja original, criei nome, visual, jogos e capas próprios. Os jogos são inventados e nada é cobrado.

## O que tem na loja

- Vitrine com os jogos em destaque
- Catálogo com filtro por plataforma, promoções e ordenação, guardados na URL
- Página de cada jogo
- Sacola com total e desconto, que continua salva ao voltar para o site
- Página de erro para endereços que não existem
- Layout para celular e computador, com navegação por teclado

## Como rodar

É preciso ter o Node.js instalado (versão 22.22.3 ou mais recente da linha 22, ou 24.15 em diante).

```bash
npm install
npm start
```

A loja abre em `http://localhost:4200`.

```bash
npm test        # testes automatizados
npm run build   # versão de produção em dist/
```

## Organização

Os componentes seguem o design atômico: peças pequenas formam peças maiores, e os dados passam do componente pai para o filho por `input()`.

```
src/app/
├── componentes/
│   ├── atomos/      capa, etiqueta e preço
│   ├── moleculas/   card do jogo, botão da sacola e aviso de erro
│   └── organismos/  menu, máquina, catálogo e rodapé
├── paginas/         início, jogo, sacola e página não encontrada
├── servicos/        catálogo de jogos e sacola
├── guards/          confere se o jogo existe antes de abrir a rota
├── pipes/           preço em reais, desconto e lista de plataformas
└── modelos/         tipo do jogo
```

## Como adicionar um jogo

1. Acrescente um item em `public/dados/jogos.json`. Os preços são em centavos.
2. Coloque a capa em `public/capas/<slug>.svg`, na proporção 3 por 4.
3. Para o jogo aparecer na máquina, inclua `"destaque": true`.

## Publicação

A cada envio para a `main`, o GitHub Actions roda os testes, gera a versão de produção e publica no GitHub Pages. O passo a passo está em `.github/workflows/pages.yml`.

## Tecnologias

Angular 22 com componentes standalone, signals, rotas sob demanda e os blocos `@if`, `@for` e `@switch`. TypeScript, CSS puro, SVG e Vitest. Fontes Dela Gothic One e Schibsted Grotesk, servidas pelo próprio projeto.
