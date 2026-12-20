import { Suspense, lazy, useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Check, Copy, BookOpen, Church, Crown, Flame, HandHeart, Heart, Mail, MapPin, QrCode, Sparkles, Users, Clock, CalendarDays, ArrowUpRight, X } from 'lucide-react'
import { GlowCard } from '@/components/ui/spotlight-card'
import { Reveal, ScrollText, SectionTitle, Tilt, Magnetic } from '@/components/ui/effects'
import { Apple, Facebook, GooglePlay, Instagram, Spotify, Tiktok, Youtube } from '@/components/ui/brand-icons'
import { cultos, img, missao, pastores, seo, site, social, valores, visao } from '@/data'
import { scroller } from '@/lib/scroll'

const ANO = new Date().getFullYear()

const Lantern = lazy(() => import('@/components/ui/lantern'))

const valorIcons = [Sparkles, Crown, BookOpen, Flame, Users, Church]

/* ------------------------------------------------------------------ SOBRE */
export function Sobre() {
  return (
    <section id="sobre" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[600px] w-[600px] -translate-x-1/2 blob blob-ember" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionTitle kicker="Sobre nós" title="Uma igreja" accent="viva" />
          <ScrollText className="mt-8 max-w-lg text-lg leading-relaxed text-cream">
            {'Somos a Igreja Evangélica Comunidade de Jesus, do Ministério Deus é Vida. A gente se reúne na Rua Rozo Lagoa, no Imirim, zona norte de São Paulo, quatro vezes por semana. Se é a sua primeira vez, chegue um pouco antes do culto para conhecer a gente.'}
          </ScrollText>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {[
              { t: 'Missão', d: missao, I: Heart },
              { t: 'Visão', d: visao, I: Sparkles },
            ].map(({ t, d, I }, i) => (
              <Reveal key={t} delay={0.15 + i * 0.1}>
                <GlowCard className="h-full p-7">
                  <I className="mb-5 h-6 w-6 text-gold" />
                  <h3 className="font-display text-3xl">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65">{d}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.2} className="relative mx-auto aspect-[4/5] w-full max-w-md sm:aspect-square lg:max-w-none">
          <div className="absolute inset-[15%] blob blob-gold" />
          <Suspense fallback={null}>
            <Lantern className="absolute inset-0" />
          </Suspense>
          <p className="pointer-events-none absolute inset-x-0 bottom-2 px-4 text-center font-script text-xl text-cream/55 sm:text-2xl">
            "Lâmpada para os meus pés é a tua palavra."
            <span className="mt-1 block font-sans text-[11px] uppercase tracking-[0.3em] text-cream/40">Salmos 119:105</span>
          </p>
        </Reveal>
      </div>

      {/* Valores */}
      <div className="mx-auto mt-36 max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle kicker="No que cremos" title="Nossos" accent="valores" />
          <Reveal>
            <p className="max-w-sm text-cream/60">É nisso que a nossa igreja crê, e é daqui que sai o que pregamos.</p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {valores.map((v, i) => {
            const I = valorIcons[i]
            return (
              <Reveal key={v.titulo} delay={(i % 3) * 0.08}>
                <Tilt className="h-full" max={8}>
                  <GlowCard className="group h-full p-8" glowColor={i % 2 ? 'sky' : 'gold'}>
                    <div className="flex items-start justify-between" style={{ transform: 'translateZ(40px)' }}>
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:bg-gold group-hover:text-night">
                        <I className="h-5 w-5" />
                      </span>
                      <span className="font-display text-5xl text-white/10">0{i + 1}</span>
                    </div>
                    <h3 className="mt-10 font-display text-3xl" style={{ transform: 'translateZ(30px)' }}>{v.titulo}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/60">{v.texto}</p>
                  </GlowCard>
                </Tilt>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- LIDERANÇA */
export function Lideranca() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [80, -80])
  const rot = useTransform(scrollYProgress, [0, 1], [5, -5])
  const fotoRef = useRef<HTMLDivElement>(null)
  /*
   * Pastor em destaque: o clique fixa o foco; o mouse por cima mostra o foco
   * enquanto estiver no card. `ativo` guarda a última posição para apagar no lugar.
   */
  const [fixo, setFixo] = useState<number | null>(null)
  const [sobre, setSobre] = useState<number | null>(null)
  const [ativo, setAtivo] = useState(0)
  const alvo = sobre ?? fixo
  const aceso = alvo !== null
  const foco = pastores[ativo].foco

  const entrar = (i: number, e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    setSobre(i)
    setAtivo(i)
  }
  const sair = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    setSobre(null)
    if (fixo !== null) setAtivo(fixo)
  }

  const destacar = (i: number) => {
    const desligar = fixo === i
    setFixo(desligar ? null : i)
    setAtivo(i)
    if (desligar) return
    /* No celular a foto fica acima dos cards: rola até ela se estiver fora da tela. */
    const el = fotoRef.current
    if (!el || !window.matchMedia('(max-width: 1023px)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < 0 || r.bottom > window.innerHeight) {
      if (scroller.lenis) scroller.lenis.scrollTo(el, { offset: -80, duration: 1.1 })
      else el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section id="lideranca" ref={ref} className="relative overflow-x-clip px-6 py-32 md:py-44">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ y }} className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <motion.div style={{ rotate: rot }} className="absolute -inset-3 rounded-[2.5rem] border border-gold/20 sm:-inset-6 lg:-inset-3 xl:-inset-6" />
          <Tilt max={10} className="relative">
            <div ref={fotoRef} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              <img
                src={img.pastores}
                alt="Pastor Daniel, Pastora Marina, Pastor Marcio e Pastora Selma"
                width={1216}
                height={1294}
                className="relative aspect-[1216/1294] w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.04]"
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ember/40 via-transparent to-gold/30 opacity-50 mix-blend-color transition-opacity duration-700 group-hover:opacity-90" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_20%,rgba(245,180,83,0.35),transparent_45%)] mix-blend-screen" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night to-transparent" />

              {/* Foco de luz no pastor selecionado */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${aceso ? 'opacity-100' : 'opacity-0'}`}
              >
                <div className="absolute inset-0 transition duration-[1.2s] ease-out group-hover:scale-[1.04]">
                  {/* escurece tudo, menos um círculo suave em volta do rosto */}
                  <div
                    className="absolute aspect-square w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      left: `${foco.x}%`,
                      top: `${foco.y}%`,
                      background: 'radial-gradient(circle, transparent 34%, rgb(7 6 10 / 0.8) 70%)',
                      boxShadow: '0 0 0 300vmax rgb(7 6 10 / 0.8)',
                    }}
                  />
                  {/* feixe de luz descendo do alto até o rosto */}
                  <div
                    className="absolute top-0 w-[30%] -translate-x-1/2 mix-blend-screen transition-[left,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      left: `${foco.x}%`,
                      height: `${foco.y + 4}%`,
                      background: 'radial-gradient(ellipse 50% 100% at 50% 100%, rgb(255 214 150 / 0.2), transparent 75%)',
                    }}
                  />
                  {/* brilho quente sobre o rosto */}
                  <div
                    className="absolute aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen transition-[left,top] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      left: `${foco.x}%`,
                      top: `${foco.y}%`,
                      background: 'radial-gradient(circle, rgb(255 214 150 / 0.32), rgb(245 180 83 / 0.1) 45%, transparent 68%)',
                    }}
                  />
                </div>
              </div>

              {/* áreas sobre os rostos: passar o mouse ou tocar acende o foco no pastor */}
              <div className="absolute inset-0 transition duration-[1.2s] ease-out group-hover:scale-[1.04]">
                {pastores.map((p, i) => (
                  <button
                    key={p.nome}
                    type="button"
                    tabIndex={-1}
                    aria-hidden
                    onClick={() => destacar(i)}
                    onPointerEnter={(e) => entrar(i, e)}
                    onPointerLeave={sair}
                    className="absolute aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
                    style={{ left: `${p.foco.x}%`, top: `${p.foco.y}%` }}
                  />
                ))}
              </div>

              {/* nome do pastor em destaque */}
              <p
                aria-live="polite"
                className={`pointer-events-none absolute inset-x-0 bottom-5 text-center transition duration-500 ${aceso ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
              >
                <span className="block text-[11px] uppercase tracking-[0.3em] text-gold/80">{pastores[ativo].titulo}</span>
                <span className="font-display text-3xl text-cream">{pastores[ativo].nome}</span>
              </p>
            </div>
          </Tilt>
        </motion.div>
        <div>
          <SectionTitle kicker="Liderança pastoral" title="Servos" accent="do Reino" />
          <ScrollText className="mt-8 text-lg leading-relaxed text-cream">
            {'Nossos pastores são servos comprometidos com o Reino de Deus, unidos no propósito de amar pessoas, ensinar a Palavra e cuidar da igreja. Lideram com oração, fé e compromisso, e estão disponíveis para ouvir, aconselhar e caminhar com cada membro.'}
          </ScrollText>
          <div className="mt-10 grid grid-cols-2 gap-3">
            {pastores.map((p, i) => {
              const sel = alvo === i
              return (
                <Reveal key={p.nome} delay={0.15 + i * 0.07}>
                  <button
                    type="button"
                    onClick={() => destacar(i)}
                    onPointerEnter={(e) => entrar(i, e)}
                    onPointerLeave={sair}
                    aria-pressed={fixo === i}
                    aria-label={`Destacar ${p.titulo} ${p.nome} na foto`}
                    className={`group flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      sel
                        ? 'border-gold/60 bg-gold/[0.08] shadow-[0_0_30px_-8px_rgba(245,180,83,0.45)]'
                        : 'border-white/10 bg-white/[0.03] hover:border-gold/40 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span
                      className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-gold to-ember p-[2px] transition ${sel ? 'scale-105' : ''}`}
                    >
                      <img
                        src={p.foto}
                        alt=""
                        width={192}
                        height={192}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-full object-cover"
                      />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-cream/45">{p.titulo}</p>
                      <p className={`font-display text-xl transition ${sel ? 'text-gold' : ''}`}>{p.nome}</p>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- CULTOS */
/* Horário da igreja: sempre o de São Paulo, seja qual for o fuso de quem visita. */
const TZ = 'America/Sao_Paulo'
const fmtSP = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ,
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
})

/** Data/hora "de parede" em São Paulo para um instante. */
function partsSP(d: Date) {
  const p = Object.fromEntries(fmtSP.formatToParts(d).map((x) => [x.type, x.value]))
  return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour, min: +p.minute, s: +p.second }
}

/** Diferença (ms) entre o relógio de São Paulo e o UTC nesse instante. */
function offsetSP(d: Date) {
  const p = partsSP(d)
  return Date.UTC(p.y, p.m, p.d, p.h, p.min, p.s) - Math.floor(d.getTime() / 1000) * 1000
}

/** Instante real de um dia/hora no relógio de São Paulo. */
function instanteSP(y: number, m: number, d: number, h: number) {
  const guess = Date.UTC(y, m, d, h)
  return new Date(guess - offsetSP(new Date(guess)))
}

function nextCulto(now: Date) {
  const sp = partsSP(now)
  const weekday = new Date(Date.UTC(sp.y, sp.m, sp.d)).getUTCDay()
  let best: { c: (typeof cultos)[number]; date: Date } | null = null
  for (const c of cultos) {
    let add = (c.dia - weekday + 7) % 7
    let d = instanteSP(sp.y, sp.m, sp.d + add, c.hora)
    if (d.getTime() + 2 * 3600e3 < now.getTime()) {
      add += 7 // o culto de hoje já terminou: vale o da semana que vem
      d = instanteSP(sp.y, sp.m, sp.d + add, c.hora)
    }
    if (!best || d < best.date) best = { c, date: d }
  }
  return best!
}

export function Cultos() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const nxt = nextCulto(now)
  const diff = Math.max(0, nxt.date.getTime() - now.getTime())
  const live = diff === 0 || (nxt.date.getTime() <= now.getTime())
  const parts = [
    ['dias', Math.floor(diff / 864e5)],
    ['horas', Math.floor(diff / 36e5) % 24],
    ['min', Math.floor(diff / 6e4) % 60],
    ['seg', Math.floor(diff / 1e3) % 60],
  ] as const

  return (
    <section id="cultos" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] blob blob-sky" />
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <SectionTitle kicker="Agenda semanal" title="Nossos" accent="cultos" />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-cream/60">Pode vir do jeito que você está. Sempre tem lugar.</p>
          </Reveal>
        </div>

        {/* Contagem para o próximo culto */}
        <Reveal delay={0.15}>
          <GlowCard className="mx-auto mt-16 max-w-3xl p-8 text-center md:p-10">
            <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
              </span>
              {live ? 'Acontecendo agora' : 'Próximo culto'}
            </p>
            <h3 className="mt-4 font-display text-4xl md:text-5xl">{nxt.c.nome}</h3>
            <p className="mt-2 text-cream/60">
              {nxt.c.diaNome}, às {nxt.c.hora}h
            </p>
            {live && (
              <div className="mt-8 flex justify-center">
                <Magnetic>
                  <a
                    href={social.aoVivo}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#ff0033] px-7 py-3.5 text-sm font-semibold text-white live-pulse transition hover:scale-[1.03]"
                  >
                    <Youtube className="live-dot h-5 w-5" /> Assistir ao vivo
                    <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />
                  </a>
                </Magnetic>
              </div>
            )}
            {live && (
              <p className="mx-auto mt-4 max-w-sm text-xs leading-relaxed text-cream/45">
                Se a transmissão não estiver no ar, ou se a live de hoje já tiver terminado, você vai para o canal da igreja no YouTube, onde pode assistir aos cultos anteriores. Em breve esta área será atualizada para o próximo culto.
              </p>
            )}
            {!live && (
              <div className="mt-8 grid grid-cols-4 gap-3">
                {parts.map(([l, v]) => (
                  <div key={l} className="rounded-2xl border border-white/10 bg-night/50 py-4">
                    <motion.p key={v} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-4xl tabular-nums md:text-6xl">
                      {String(v).padStart(2, '0')}
                    </motion.p>
                    <p className="text-[11px] uppercase tracking-[0.3em] text-cream/45">{l}</p>
                  </div>
                ))}
              </div>
            )}
          </GlowCard>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cultos.map((c, i) => {
            const isNext = c === nxt.c
            return (
              <Reveal key={c.nome} delay={i * 0.08}>
                <Tilt max={10} className="h-full">
                  <div
                    className={`relative h-full overflow-hidden rounded-3xl border p-7 transition ${
                      isNext ? 'border-gold/50 bg-gradient-to-b from-gold/15 to-transparent' : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-cream/50">
                      <CalendarDays className="h-5 w-5" />
                      {isNext &&
                        (live ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-ember px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-night">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-night" /> Agora
                          </span>
                        ) : (
                          <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-night">Próximo</span>
                        ))}
                    </div>
                    <p className="mt-10 text-xs uppercase tracking-[0.3em] text-gold">{c.diaNome}</p>
                    <p className="mt-1 font-display text-7xl leading-none">
                      {c.hora}
                      <span className="text-3xl text-cream/50">h</span>
                    </p>
                    <p className="mt-4 font-display text-2xl italic">{c.nome}</p>
                    <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 blob blob-ember" />
                  </div>
                </Tilt>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center text-sm text-cream/60 sm:flex-row">
            <MapPin className="h-4 w-4 text-gold" /> {site.endereco}, {site.cidade}
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-2 text-gold underline-offset-4 hover:underline">
              Como chegar <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- OFERTA */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const t = document.createElement('textarea')
    t.value = text
    document.body.appendChild(t)
    t.select()
    document.execCommand('copy')
    t.remove()
  }
}

/** Botão pequeno de copiar, usado nos dados bancários. */
function CopyField({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        await copyText(value)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      aria-label={copied ? `${label} copiada` : `Copiar ${label}`}
      title={copied ? 'Copiado!' : `Copiar ${label}`}
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition ${
        copied ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300' : 'border-white/10 bg-white/5 text-cream/60 hover:border-gold/50 hover:text-gold'
      }`}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  )
}

function CopyPix() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await copyText(site.pix)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }
  return (
    <button
      onClick={copy}
      aria-live="polite"
      className={`relative mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:scale-[1.02] ${
        copied ? 'bg-emerald-400 text-night' : 'bg-gradient-to-r from-gold to-ember text-night shadow-[0_10px_30px_-10px_rgba(255,113,12,0.7)]'
      }`}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? 'Chave copiada!' : 'Copiar chave Pix'}
    </button>
  )
}

export function Oferta() {
  return (
    <section id="oferta" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionTitle kicker="Generosidade" title="Dízimo" accent="e Oferta" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-cream/70">
              Dízimos e ofertas são expressões de gratidão, fé e obediência a Deus. Você pode contribuir pelo Pix:
              escaneie o QR Code ou copie a chave, que é o CNPJ da igreja. Se preferir, faça uma transferência bancária.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <blockquote className="mt-10 border-l-2 border-gold/60 pl-6 font-display text-2xl italic text-cream/80">
              "Cada um dê conforme determinou em seu coração... porque Deus ama quem dá com alegria."
              <span className="mt-2 block font-sans text-xs not-italic uppercase tracking-[0.3em] text-cream/40">2 Coríntios 9:7</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white shadow-[0_8px_24px_-10px_rgba(229,23,63,0.6)]">
                  <img src="/bradesco.svg" alt="Bradesco" width={28} height={28} className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-cream/45">Transferência bancária</p>
                  <p className="font-display text-2xl leading-tight">
                    Banco {site.banco.nome} <span className="whitespace-nowrap text-cream/40">({site.banco.codigo})</span>
                  </p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { l: 'Agência', v: site.banco.agencia },
                  { l: 'Conta corrente', v: site.banco.conta },
                ].map((f) => (
                  <div key={f.l} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-night/40 py-2 pl-4 pr-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-cream/45">{f.l}</p>
                      <p className="font-mono text-lg tracking-wide text-cream">{f.v}</p>
                    </div>
                    <CopyField value={f.v} label={f.l.toLowerCase()} />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-cream/50">
                Favorecido: Igreja Evangélica Comunidade de Jesus · <span className="whitespace-nowrap">CNPJ {site.cnpj}</span>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <Tilt max={8} className="mx-auto w-full max-w-sm">
            <div className="relative flex flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#3a2418] via-[#1a1114] to-[#0d0a10] p-6 shadow-[0_40px_80px_-20px_rgba(255,113,12,0.35)] sm:p-8">
              <div className="absolute -right-20 -top-20 h-60 w-60 blob blob-gold" />
              <div className="relative flex items-center justify-between">
                <img src={img.logo} alt="" width={256} height={256} className="h-10 w-10" />
                <HandHeart className="h-7 w-7 text-gold" />
              </div>
              <div className="relative mt-6 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cream/50">Contribua via</p>
                  <p className="font-display text-6xl leading-none sm:text-7xl">Pix</p>
                </div>
                <p className="pb-1 text-right text-xs text-cream/50">Comunidade<br />de Jesus</p>
              </div>
              <div className="relative mt-6 rounded-2xl bg-cream p-4 text-center text-night" style={{ transform: 'translateZ(40px)' }}>
                <img src={img.qrPix} alt="QR Code Pix da Comunidade de Jesus" width={240} height={240} loading="lazy" decoding="async" className="mx-auto aspect-square w-full max-w-[240px]" />
                <p className="mt-3 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-night/60 sm:text-[11px]">
                  <QrCode className="h-3.5 w-3.5 shrink-0" /> Escaneie no app do banco
                </p>
              </div>
              <div className="relative mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-cream/45">Chave Pix (CNPJ)</p>
                  <p className="font-mono text-sm tracking-wide text-cream sm:text-base">{site.cnpj}</p>
                </div>
              </div>
              <CopyPix />
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- APP */
export function AppSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotY = useTransform(scrollYProgress, [0, 0.5, 1], [-35, 0, 25])
  const rotX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -10])
  const y = useTransform(scrollYProgress, [0, 1], [120, -120])

  return (
    <section id="app" ref={ref} className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-[#1b1216] via-ink to-[#0a1418]">
        <div className="grid items-center gap-10 p-8 md:p-16 lg:grid-cols-2">
          <div>
            <SectionTitle kicker="Aplicativo" title="Baixe o" accent="nosso app" />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-lg text-cream/70">
                Baixe o app oficial da Comunidade de Jesus e acompanhe nossos cultos, eventos e novidades direto no seu celular.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Magnetic>
                  <a href={social.playStore} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black px-5 py-3 transition hover:border-gold/50">
                    <GooglePlay className="h-7 w-7" />
                    <span className="text-left leading-tight">
                      <span className="block text-[11px] uppercase tracking-wider text-cream/50">Disponível no</span>
                      <span className="font-semibold">Google Play</span>
                    </span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={social.appStore} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black px-5 py-3 transition hover:border-gold/50">
                    <Apple className="h-7 w-7" />
                    <span className="text-left leading-tight">
                      <span className="block text-[11px] uppercase tracking-wider text-cream/50">Baixar na</span>
                      <span className="font-semibold">App Store</span>
                    </span>
                  </a>
                </Magnetic>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 hidden gap-6 md:flex">
                {[
                  { src: img.qrPlay, l: 'Android' },
                  { src: img.qrApple, l: 'iPhone' },
                ].map((q) => (
                  <div key={q.l} className="text-center">
                    <img src={q.src} alt={`QR Code ${q.l}`} width={390} height={390} className="h-24 w-24 rounded-xl bg-white p-1.5" loading="lazy" decoding="async" />
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/45">{q.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="relative -mx-8 flex justify-center [perspective:1200px] md:-mx-16 lg:-my-16 lg:ml-0 lg:justify-end">
            <div className="absolute inset-0 m-auto h-96 w-96 blob blob-gold" />
            <motion.img
              src={img.celular}
              alt="App da Comunidade de Jesus"
              width={1100}
              height={618}
              style={{ rotateY: rotY, rotateX: rotX, y }}
              className="relative w-full max-w-[34rem] origin-right sm:w-[112%] drop-shadow-[0_50px_60px_rgba(0,0,0,0.7)] lg:w-[118%] lg:max-w-none"
              loading="lazy" decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- PODCAST */
export function Podcast() {
  const [load, setLoad] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: '400px' })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="podcast" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] blob blob-ember" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionTitle
            kicker="Ouça também"
            title={
              <img
                src="/cj-logo.webp"
                alt="CJ"
                width={355}
                height={274}
                className="inline-block h-[0.78em] w-auto align-[-0.04em]"
              />
            }
            accent="Podcast"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-cream/70">
              Mensagens e conversas da Comunidade de Jesus para ouvir no caminho do trabalho, na academia ou em casa. Os episódios
              ficam no Spotify e no YouTube, onde você também pode assistir.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex h-12 w-full max-w-[330px] items-end gap-[1.8%]" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="eq-bar min-w-0 flex-1 rounded-full bg-gradient-to-t from-ember to-gold"
                  style={{ animationDelay: `${(i * 137) % 900}ms`, animationDuration: `${700 + ((i * 53) % 600)}ms` }}
                />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={social.podcast}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#1ed760] px-7 py-3.5 text-sm font-semibold text-black shadow-[0_10px_40px_-10px_rgba(30,215,96,0.7)] transition hover:scale-[1.03]"
                >
                  <Spotify className="h-5 w-5" /> Ouvir no Spotify
                  <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 group-hover:translate-x-full" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={social.podcastYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur transition hover:scale-[1.03] hover:border-[#ff0033]/60 hover:bg-[#ff0033]/10"
                >
                  <Youtube className="h-5 w-5 text-[#ff0033]" /> Assistir no YouTube
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div ref={ref} className="group relative mx-auto w-full max-w-lg">
            {/* disco de vinil que gira atrás do player */}
            <div className="vinyl absolute -top-10 right-[-12%] hidden aspect-square w-[62%] rounded-full transition-transform duration-1000 ease-out group-hover:translate-x-[12%] sm:block">
              <div className="absolute inset-[34%] grid place-items-center rounded-full bg-gradient-to-br from-gold to-ember">
                <img src={img.logo} alt="" width={256} height={256} className="w-3/4" />
              </div>
            </div>
            <GlowCard className="relative p-3">
              <div className="h-[352px] overflow-hidden rounded-2xl bg-ink">
                {load && (
                  <iframe
                    title="CJ Podcast no Spotify"
                    src={social.podcastEmbed}
                    className="h-[352px] w-full"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                )}
              </div>
            </GlowCard>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ MODAL SEO */
/* <dialog> nativo: fecha no Esc, prende o foco e o texto fica no HTML para o Google. */
function SeoModal() {
  const ref = useRef<HTMLDialogElement>(null)
  const open = () => {
    scroller.lenis?.stop()
    ref.current?.showModal()
  }
  return (
    <>
      <button type="button" onClick={open} className="inline-block py-3 hover:text-cream">
        SEO
      </button>
      <dialog
        ref={ref}
        aria-labelledby="seo-titulo"
        onClose={() => scroller.lenis?.start()}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-ink p-0 text-left text-cream shadow-2xl backdrop:bg-night/80 backdrop:backdrop-blur-sm"
      >
        <div data-lenis-prevent className="max-h-[85dvh] overflow-y-auto p-8 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <h2 id="seo-titulo" className="font-display text-3xl leading-tight md:text-4xl">
              {seo.titulo}
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Fechar"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 transition hover:border-gold hover:bg-gold hover:text-night"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {seo.palavras.map((k) => (
              <li key={k} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-cream/65 md:text-sm">
                {k}
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  )
}

/* -------------------------------------------------------------- CONTATO */
export function Contato() {
  const redes = [
    { href: social.instagram, I: Instagram, l: 'Instagram' },
    { href: social.youtube, I: Youtube, l: 'YouTube' },
    { href: social.facebook, I: Facebook, l: 'Facebook' },
    { href: social.tiktok, I: Tiktok, l: 'TikTok' },
    { href: social.podcast, I: Spotify, l: 'CJ Podcast no Spotify' },
  ]
  return (
    <footer id="contato" className="relative overflow-hidden border-t border-white/10 px-6 pt-32">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 blob blob-ember" />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle kicker="Venha nos visitar" title="Esperamos" accent="você" />
            <div className="mt-10 space-y-5">
              <Reveal delay={0.1}>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`} target="_blank" rel="noreferrer" className="group flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:bg-gold group-hover:text-night">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.25em] text-cream/45">Endereço</span>
                    <span className="text-lg">{site.endereco}</span>
                    <span className="block text-cream/60">{site.cidade} · CEP {site.cep}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal delay={0.15}>
                <a href={`mailto:${site.email}`} className="group flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:bg-gold group-hover:text-night">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.25em] text-cream/45">E-mail</span>
                    <span className="text-base [overflow-wrap:anywhere] sm:text-lg">
                      {site.email.split('@')[0]}@<wbr />
                      {site.email.split('@')[1]}
                    </span>
                  </span>
                </a>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <Clock className="h-5 w-5" />
                  </span>
                  <span className="text-cream/70">
                    <span className="block text-xs uppercase tracking-[0.25em] text-cream/45">Cultos</span>
                    Ter e Sex 20h · Sáb e Dom 19h
                  </span>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.25}>
              <div className="mt-10 flex gap-3">
                {redes.map(({ href, I, l }) => (
                  <Magnetic key={l}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={l} className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:border-gold hover:bg-gold hover:text-night">
                      <I className="h-5 w-5" />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="h-full min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10">
              <iframe
                title="Mapa da Comunidade de Jesus"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`}
                className="h-full min-h-[360px] w-full [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.6)_brightness(0.9)]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <p
          aria-hidden="true"
          className="mt-24 flex select-none items-center justify-center gap-x-[0.3em] whitespace-nowrap pb-[0.12em] font-display text-[clamp(1.75rem,calc((100vw-3rem)/9.4),7.5rem)] font-medium leading-[1.1] tracking-tight text-white/[0.06] md:mt-28"
        >
          <img src={img.logo} alt="" width={256} height={256} loading="lazy" className="h-[0.95em] w-[0.95em] shrink-0 opacity-[0.08]" />
          <span>Comunidade de Jesus</span>
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-center text-xs text-cream/45 md:flex-row md:text-left">
          <div>
            <p>© {ANO} Comunidade de Jesus. Todos os direitos reservados.</p>
            <p className="mt-1">
              {site.nomeCompleto} · CNPJ {site.cnpj}
            </p>
          </div>
          <div className="flex flex-col items-center gap-1 md:items-end">
            <div className="flex items-center gap-4">
              <a href={site.termos} target="_blank" rel="noreferrer" className="inline-block py-3 hover:text-cream">
                Termos e Política de Privacidade
              </a>
              <span aria-hidden="true" className="text-cream/20">·</span>
              <SeoModal />
            </div>
            <p>
              Desenvolvido por{' '}
              <a href="https://cassidori.dev" target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-gold hover:underline">
                cassidori.dev
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
