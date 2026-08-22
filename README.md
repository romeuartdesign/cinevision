# CINE VISION — Landing Page (React + Vite)

Conversão do protótipo HTML para React com componentes subdivididos.
Identidade visual, textos, animações e estrutura de seções são idênticos
ao arquivo `cinevision-site.html`.

---

## Como rodar

```bash
npm install     # instala React e Vite (precisa de internet, só na 1ª vez)
npm run dev     # abre em http://localhost:5173
```

Para gerar a versão de produção:

```bash
npm run build   # gera a pasta dist/
npm run preview # testa a dist/ localmente
```

A pasta `dist/` é o que você publica na hospedagem.

---

## Estrutura

```
cinevision-react/
├── index.html                  ponto de entrada do Vite
├── package.json
├── vite.config.js
│
├── public/                     servido como estático, NÃO passa pelo bundle
│   └── assets/
│       ├── videos/             7 arquivos .mp4
│       ├── images/             3 posters .jpg
│       └── fonts/              ← coloque a Monrope aqui
│
└── src/
    ├── main.jsx                monta o App e importa os 3 CSS
    ├── App.jsx                 ordem das seções (o "roteiro" da página)
    │
    ├── data/
    │   ├── assets.js           TODOS os caminhos de mídia
    │   └── content.js          TODOS os textos, preços e links
    │
    ├── hooks/
    │   ├── useReveal.js        reveal por scroll (IntersectionObserver)
    │   ├── useScrollProgress.js  barra de progresso do topo
    │   └── usePageLoaded.js    abre o letterbox e dispara a entrada do Hero
    │
    ├── components/
    │   ├── BackgroundVideo.jsx vídeo de fundo + aviso se o arquivo faltar
    │   ├── Section.jsx         wrapper que aplica o reveal
    │   ├── SceneTag.jsx        eyebrow vermelho com o fio
    │   ├── Letterbox.jsx       barras cinematográficas
    │   ├── ScrollProgress.jsx
    │   ├── Nav.jsx
    │   ├── Hero.jsx
    │   ├── Sobre.jsx
    │   ├── Impacto.jsx
    │   ├── CardScene.jsx       reutilizado por Casais / Casamentos / Eventos
    │   ├── Pacotes.jsx
    │   ├── Drone.jsx
    │   ├── Fechamento.jsx
    │   ├── Contato.jsx
    │   └── Rodape.jsx
    │
    └── styles/
        ├── tokens.css          @font-face da Monrope + paleta oficial
        ├── base.css            reset, tipografia, temas claro/escuro, nav
        └── sections.css        estilos de cada seção
```

---

## Onde mexer

| Quero mudar... | Arquivo |
|---|---|
| Um vídeo ou poster | `src/data/assets.js` |
| Textos, preços, links, WhatsApp | `src/data/content.js` |
| A ordem das seções | `src/App.jsx` |
| Cores ou tipografia | `src/styles/tokens.css` |
| O visual de uma seção | `src/styles/sections.css` |

Para trocar um vídeo sem editar código: substitua o arquivo em
`public/assets/videos/` mantendo o mesmo nome.

---

## Vídeos

Todos em H.264 High, 1920×1080, ~4 Mbps, sem áudio, com `faststart`.

| Arquivo | Seção | Tamanho | Ligado? |
|---|---|---|---|
| `hero.mp4` | Capa | 26,2 MB | sim |
| `impacto.mp4` | Foto de impacto | 6,7 MB | sim |
| `drone.mp4` | Drone | 38,6 MB | sim |
| `sobre.mp4` | Sobre | 35,2 MB | não |
| `eventos-01.mp4` | Eventos & Ensaios | 8,8 MB | não |
| `eventos-02.mp4` | Eventos & Ensaios | 10,8 MB | não |
| `reserva-praia.mp4` | reserva visual | 9,5 MB | não |

Os quatro marcados como "não" já estão em disco e declarados em
`src/data/assets.js`, mas ainda não foram conectados a nenhuma seção.

---

## Fontes

`public/assets/fonts/` está **vazia**. Coloque os arquivos da Monrope
(`.ttf` ou `.otf`, seis pesos) para a tipografia correta aparecer.
Sem eles a página cai numa fonte de sistema.

---

## Publicação

O `vite.config.js` está com `base: '/'`, que serve para publicar na raiz
do domínio (Vercel, Netlify, Cloudflare Pages, hospedagem comum).

Se for publicar dentro de uma subpasta — por exemplo
`seudominio.com.br/cinevision/` — altere para:

```js
base: '/cinevision/',
```

e também o prefixo em `src/data/assets.js` e nos `@font-face` de
`src/styles/tokens.css`.
