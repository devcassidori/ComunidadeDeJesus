<div align="center">

<img src="public/emblema.webp" alt="Emblema da Comunidade de Jesus" width="96" />

# Comunidade de Jesus

Site da Igreja Evangélica Comunidade de Jesus, Ministério Deus é Vida, no Imirim, zona norte de São Paulo.

Feito em React, TypeScript, Vite e three.js, com cenas em 3D, animações ligadas à rolagem e layout pensado primeiro para o celular.

</div>

![Abertura do site com a cruz de luz sobre as montanhas](docs/screenshots/desktop-inicio.webp)

## Prints

### Computador

| | |
|---|---|
| ![Sobre nós, com o lampião 3D](docs/screenshots/desktop-sobre.webp) | ![Liderança pastoral](docs/screenshots/desktop-lideranca.webp) |
| **Sobre nós**: missão, visão e o lampião em 3D | **Liderança**: foto dos pastores com moldura animada |
| ![Agenda de cultos com contagem regressiva](docs/screenshots/desktop-cultos.webp) | ![Dízimo e oferta com Pix](docs/screenshots/desktop-oferta.webp) |
| **Cultos**: contagem regressiva para o próximo culto | **Dízimo e Oferta**: QR Code e botão para copiar a chave Pix |
| ![CJ Podcast com player do Spotify](docs/screenshots/desktop-podcast.webp) | ![Seção do aplicativo](docs/screenshots/desktop-app.webp) |
| **CJ Podcast**: player do Spotify e link do YouTube | **Aplicativo**: links e QR Codes das lojas |

![Contato e rodapé com mapa](docs/screenshots/desktop-contato.webp)

### Celular

![Telas do site no celular](docs/screenshots/mobile.webp)

## O que o site tem

- **Abertura em 3D.** Uma cena em three.js com céu estrelado, nebulosa, uma cruz de luz e camadas de montanhas. A câmera acompanha a rolagem e o mouse. Se o aparelho estiver lento, a cena reduz a qualidade sozinha.
- **Lampião 3D** na seção Sobre nós, com chama animada, luz que tremula e balanço que segue o mouse.
- **Contagem regressiva dos cultos** sempre no horário de São Paulo, seja qual for o fuso de quem visita. Durante o culto aparece "Acontecendo agora", e depois a contagem passa para o culto seguinte.
- **Pix**: QR Code e botão que copia a chave (o CNPJ da igreja).
- **CJ Podcast** com o player do Spotify e botões para o Spotify e o YouTube.
- **Botão flutuante** com o emblema da igreja, que aparece depois da abertura, mostra o progresso da página e volta ao topo no clique.
- **Animações**: títulos que sobem palavra por palavra, textos que acendem conforme a rolagem, cartões com inclinação 3D e brilho que segue o cursor, botões magnéticos e rolagem suave.
- **Acessibilidade**: respeita a opção do sistema de reduzir movimento, as imagens têm texto alternativo e os botões e links têm área de toque de pelo menos 44px no celular.

## Responsivo e leve

- Conferido em 9 larguras, de 320px a 1920px, sem rolagem para os lados nem conteúdo cortado.
- Todas as imagens estão no próprio projeto, em WebP e com largura e altura definidas, para a página não "pular" enquanto carrega.
- As cenas 3D param de desenhar quando saem da tela, e o lampião só é baixado quando a seção dele se aproxima.
- O código é dividido em partes (three.js, animações e o restante), então o navegador guarda cada parte em cache separadamente.

## Tecnologias

| | |
|---|---|
| Base | [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Vite](https://vite.dev) |
| Estilo | [Tailwind CSS v4](https://tailwindcss.com) |
| 3D | [three.js](https://threejs.org) com bloom em pós-processamento |
| Animação | [Motion](https://motion.dev), [GSAP](https://gsap.com), [Lenis](https://lenis.darkroom.engineering) |
| Ícones | [Lucide](https://lucide.dev) e ícones de marcas em SVG |
| Componentes base | [21st.dev](https://21st.dev) (Horizon Hero e Spotlight Card, adaptados) |
| Qualidade | [Oxlint](https://oxc.rs) |

## Como rodar

É preciso ter o [Node.js](https://nodejs.org) 22 ou mais recente.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Checa os tipos e gera a versão final em `dist/` |
| `npm run preview` | Serve a versão de `dist/` para conferir antes de publicar |
| `npm run lint` | Roda o Oxlint |

## Publicação

O resultado de `npm run build` é um site estático na pasta `dist/`. Dá para publicar em qualquer hospedagem de arquivos estáticos, como Vercel, Netlify, Cloudflare Pages ou GitHub Pages.

## Estrutura

```
src/
├── App.tsx                     # ordem das seções e rolagem suave
├── data.ts                     # textos, horários, endereço, redes e links
├── index.css                   # cores do tema, fontes e efeitos globais
├── lib/scroll.ts               # rolar até o topo
└── components/
    ├── sections/
    │   ├── Navbar.tsx          # menu do topo e menu do celular
    │   └── Sections.tsx        # Sobre, Liderança, Cultos, Oferta, Podcast, App e rodapé
    └── ui/
        ├── horizon-hero.tsx    # abertura em 3D
        ├── lantern.tsx         # lampião em 3D
        ├── spotlight-card.tsx  # cartões com brilho que segue o cursor
        ├── back-to-top.tsx     # botão flutuante
        ├── effects.tsx         # Reveal, Tilt, Magnetic, títulos e textos animados
        └── brand-icons.tsx     # ícones das redes sociais
public/                         # imagens (WebP), favicon e emblema
docs/screenshots/               # prints usados neste README
```

## Como editar o conteúdo

Quase tudo o que aparece no site está em [`src/data.ts`](src/data.ts):

- **Cultos**: dia da semana (0 = domingo), hora e nome. A contagem regressiva e os cartões de horário usam essa lista.
- **Endereço, e-mail, CNPJ e chave Pix**.
- **Redes sociais, podcast e lojas do aplicativo**.
- **Missão, visão, valores e nomes dos pastores**.

As cores do tema ficam no bloco `@theme` de [`src/index.css`](src/index.css).

---

<div align="center">

Desenvolvido por <a href="https://cassidori.dev" target="_blank">cassidori.dev</a>

</div>
