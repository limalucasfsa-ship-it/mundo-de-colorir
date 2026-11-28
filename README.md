# Mundo de Colorir: loja

Loja de pacotes de desenhos para colorir em PDF. Site 100% estático (Next.js),
sem banco de dados: a compra acontece no checkout da **Cakto**.

## Autor

**Lucas Lima**

## Configurar produtos e links da Cakto

Tudo fica em um único arquivo: [`src/data/catalog.ts`](src/data/catalog.ts).

Para cada produto:

- `caktoUrl`: cole o link de checkout da Cakto (ex.: `https://pay.cakto.com.br/abc123`).
  Sem link, o botão aparece como **"Em breve"** no site publicado
  (e como "Link Cakto pendente" em desenvolvimento).
- `priceCents` / `originalPriceCents`: preço em centavos (`1290` = R$ 12,90). Use os
  mesmos valores cadastrados na Cakto.
- `pageCount`, `paperFormat`, `ageRecommendation`, textos: confira com o PDF real.

Depoimentos: adicione só depoimentos reais em `testimonials`. A seção aparece
sozinha quando houver pelo menos um.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar

```bash
npm run build
```

Gera a pasta `out/` com o site pronto. Na Vercel, basta importar o repositório
(o diretório raiz do projeto é esta pasta). Também funciona na Netlify,
Cloudflare Pages ou qualquer hospedagem de arquivos estáticos.

## Estrutura

- `src/data/catalog.ts`: produtos, categorias, links da Cakto e perguntas frequentes
- `src/components/`: menu, rodapé, cards, página do produto, botão de compra
- `src/lib/motion.ts`: animações com GSAP (respeitam "reduzir movimento" do sistema)
- `public/images/`: imagens otimizadas usadas no site
- `assets-originais/`: imagens originais em alta resolução (não vão para o site)
