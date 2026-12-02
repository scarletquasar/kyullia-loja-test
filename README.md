# Kyullia Store

Site estático em React + Vite para a loja Kyullia: uma vitrine escura, rápida e simplificada, inspirada na lógica de loja alternativa da referência enviada.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Conteúdo editável sem backend

- `src/content/catalog.json` concentra configuração da loja, hero, categorias e produtos;
- a lista `products` concentra as peças publicadas, com imagens, detalhes e link externo de compra;
- `src/content/descriptions/*.md` guarda a descrição completa de cada produto quando eles forem adicionados;
- a rota `#produto/<slug>` abre a página detalhada do produto;
- o botão “comprar agora” usa o `buyUrl` definido no JSON e abre o canal externo;
- todo o conteúdo textual, imagens e links da hero vêm de `site.hero` no JSON.
- `public/kyullia-logo.png` contém a logo recortada com fundo transparente e é usada no site e no favicon.

Para publicar uma peça, inclua um objeto em `products`, crie um Markdown com o mesmo slug e registre o import do arquivo em `src/App.jsx`.

## O que já está incluído

- página responsiva com hero editorial e textura de fundo;
- catálogo com filtro por categoria, preparado para receber novos produtos;
- página de produto com galeria, descrição Markdown e compra externa;
- logo Kyullia em PNG transparente e favicon;
- navegação por teclado, labels, estados de vazio e feedbacks de interação.
