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

export const pastores = ['Pastor Daniel', 'Pastora Marina', 'Pastor Marcio', 'Pastora Selma']

/** dia: 0 = domingo … 6 = sábado */
export const cultos = [
  { dia: 2, diaNome: 'Terça-feira', hora: 20, nome: 'Culto da Presença' },
  { dia: 5, diaNome: 'Sexta-feira', hora: 20, nome: 'Sexta do Encontro' },
  { dia: 6, diaNome: 'Sábado', hora: 19, nome: 'Culto da Família' },
  { dia: 0, diaNome: 'Domingo', hora: 19, nome: 'Culto dos Adoradores' },
]
