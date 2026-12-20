const ASSETS = 'https://www.comunidadedejesus.com.br/assets'

export const site = {
  nome: 'Comunidade de Jesus',
  nomeCompleto: 'Igreja Evangélica Comunidade de Jesus, Ministério Deus é Vida',
  cnpj: '02.362.215/0001-88',
  /** chave Pix = CNPJ (só números) */
  pix: '02362215000188',
  /** conta para transferência (TED/depósito) */
  banco: { nome: 'Bradesco', codigo: '237', agencia: '0312', conta: '67797-3' },
  endereco: 'Rua Rozo Lagoa, 109, Imirim',
  cidade: 'São Paulo, SP',
  cep: '02471-210',
  email: 'suporte@comunidadedejesus.com.br',
  mapsQuery: 'Rua Rozo Lagoa, 109 - Imirim, São Paulo - SP',
  termos: `${ASSETS}/termo/Termos-e-Condições-de-Uso.pdf`,
}

export const img = {
  logo: '/emblema.webp',
  pastores: '/pastores.webp',
  celular: '/app-celular.webp',
  qrPix: '/qr-pix.webp',
  qrPlay: '/qr-android.webp',
  qrApple: '/qr-iphone.webp',
}

export const social = {
  instagram: 'https://www.instagram.com/comunidadedejesusoficial/',
  facebook: 'https://www.facebook.com/comunidadedejesusoficial',
  youtube: 'https://www.youtube.com/@comunidadedejesusoficial',
  /** /live sempre abre a transmissão que está no ar no canal */
  aoVivo: 'https://www.youtube.com/@comunidadedejesusoficial/live',
  tiktok: 'https://www.tiktok.com/@comunidadedejesus',
  podcast: 'https://open.spotify.com/show/033pnNQKVsPy77i6V2qIZl',
  podcastYoutube: 'https://www.youtube.com/@comunidadedejesusoficial/podcasts',
  podcastEmbed: 'https://open.spotify.com/embed/show/033pnNQKVsPy77i6V2qIZl?utm_source=generator&theme=0',
  playStore: 'https://play.google.com/store/apps/details?id=com.iecj.app',
  appStore: 'https://apps.apple.com/br/app/iecj/id6743963909',
}

export const nav = [
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Liderança', href: '#lideranca' },
  { label: 'Cultos', href: '#cultos' },
  { label: 'Dízimo e Oferta', href: '#oferta' },
  { label: 'Podcast', href: '#podcast' },
  { label: 'Nosso App', href: '#app' },
]

export const missao =
  'Anunciar o Plano de Salvação através da exposição das Sagradas Escrituras, criando um ambiente para a transformação de vidas.'

export const visao =
  'Ser uma igreja relevante em tempos em que muitos abandonam os valores sagrados, anunciando as Boas-Novas de forma contemporânea, sem perder a essência do Evangelho.'

export const valores = [
  { titulo: 'Obra Redentora', texto: 'Fé na obra redentora de Cristo, consumada na cruz e na ressurreição.' },
  { titulo: 'Trindade', texto: 'Fé no Deus Triúno: Pai, Filho e Espírito Santo.' },
  { titulo: 'Escrituras', texto: 'Cremos na infalibilidade das Sagradas Escrituras como Palavra de Deus.' },
  { titulo: 'Adoração', texto: 'Adoramos a Deus em espírito e em verdade, no culto e fora dele.' },
  { titulo: 'Comunhão', texto: 'Comunhão fraterna. Cuidamos uns dos outros como irmãos.' },
  { titulo: 'Reino', texto: 'Compromisso com o Reino de Deus, também fora das paredes da igreja.' },
]

/**
 * foco: centro do rosto de cada pastor na imagem /pastores.webp (em %),
 * usado para posicionar o foco de luz ao clicar ou passar o mouse no card.
 */
export const pastores = [
  { titulo: 'Pastor', nome: 'Daniel', foto: '/pastores/daniel.webp', foco: { x: 47, y: 57 } },
  { titulo: 'Pastora', nome: 'Marina', foto: '/pastores/marina.webp', foco: { x: 79, y: 46 } },
  { titulo: 'Pastor', nome: 'Marcio', foto: '/pastores/marcio.webp', foco: { x: 52, y: 14 } },
  { titulo: 'Pastora', nome: 'Selma', foto: '/pastores/selma.webp', foco: { x: 22, y: 33 } },
]

/** dia: 0 = domingo … 6 = sábado */
export const cultos = [
  { dia: 2, diaNome: 'Terça-feira', hora: 20, nome: 'Culto da Presença' },
  { dia: 5, diaNome: 'Sexta-feira', hora: 20, nome: 'Sexta do Encontro' },
  { dia: 6, diaNome: 'Sábado', hora: 19, nome: 'Culto da Família' },
  { dia: 0, diaNome: 'Domingo', hora: 19, nome: 'Culto dos Adoradores' },
]

/** Palavras-chave da modal "SEO" do rodapé: ficam no HTML mesmo com a modal fechada, para o Google ler. */
export const seo = {
  titulo: 'Palavras-chave',
  palavras: [
    'igreja evangélica',
    'igreja evangélica perto de mim',
    'igreja perto de mim',
    'igreja cristã',
    'igreja cristã perto de mim',
    'igreja em São Paulo',
    'igreja evangélica em São Paulo',
    'igreja zona norte',
    'igreja zona norte SP',
    'igreja evangélica zona norte',
    'igreja no Imirim',
    'igreja evangélica Imirim',
    'igreja Rua Rozo Lagoa',
    'igreja Casa Verde',
    'igreja evangélica Casa Verde',
    'igreja Santana',
    'igreja evangélica Santana',
    'igreja Mandaqui',
    'igreja evangélica Mandaqui',
    'igreja Limão',
    'igreja evangélica Limão',
    'igreja Lauzane Paulista',
    'igreja Vila Nova Cachoeirinha',
    'igreja Tucuruvi',
    'igreja Jardim São Paulo',
    'igreja Água Fria',
    'igreja Vila Mazzei',
    'igreja Freguesia do Ó',
    'igreja Brasilândia',
    'igreja Parada Inglesa',
    'igreja Carandiru',
    'igreja Vila Guilherme',
    'igreja Tremembé',
    'igreja Cantareira',
    'igreja perto do metrô Santana',
    'igreja perto do metrô Jardim São Paulo',
    'Comunidade de Jesus',
    'Igreja Comunidade de Jesus',
    'Igreja Evangélica Comunidade de Jesus',
    'Comunidade de Jesus São Paulo',
    'Comunidade de Jesus Imirim',
    'Ministério Deus é Vida',
    'IECJ',
    'CJ Igreja',
    'Pastor Daniel',
    'Pastora Marina',
    'Pastor Marcio',
    'Pastora Selma',
    'culto evangélico',
    'culto hoje',
    'culto perto de mim',
    'culto de terça',
    'culto de sexta',
    'culto de sábado',
    'culto de domingo',
    'culto domingo à noite',
    'culto às 19h',
    'culto às 20h',
    'Culto da Presença',
    'Sexta do Encontro',
    'Culto da Família',
    'Culto dos Adoradores',
    'culto ao vivo',
    'culto online',
    'culto ao vivo hoje',
    'assistir culto ao vivo',
    'culto no YouTube',
    'igreja ao vivo',
    'pregação ao vivo',
    'pregação evangélica',
    'palavra de Deus',
    'estudo bíblico',
    'Bíblia',
    'Evangelho',
    'Jesus',
    'Jesus Cristo',
    'fé cristã',
    'louvor',
    'louvor e adoração',
    'adoração',
    'oração',
    'pedido de oração',
    'comunhão',
    'igreja acolhedora',
    'igreja para família',
    'igreja para jovens',
    'igreja para casais',
    'igreja para iniciantes',
    'primeira vez na igreja',
    'igreja contemporânea',
    'igreja moderna',
    'congregar',
    'onde congregar em São Paulo',
    'igreja para congregar',
    'voltar para a igreja',
    'conhecer Jesus',
    'aceitar Jesus',
    'batismo',
    'dízimo e oferta',
    'oferta Pix igreja',
    'podcast cristão',
    'CJ Podcast',
    'podcast evangélico',
    'app da igreja',
    'aplicativo da igreja',
    'igreja no Instagram',
    'igreja no TikTok',
    'igreja evangélica SP',
    'igreja zona norte São Paulo',
    'melhor igreja zona norte',
    'igreja aberta hoje',
    'horário de culto',
    'endereço da igreja',
  ],
}
