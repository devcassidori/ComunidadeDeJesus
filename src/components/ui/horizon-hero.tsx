/**
 * Adaptado do "Horizon Hero Section" (21st.dev — @lovesickfromthe6ix).
 * Cena three.js com campo de estrelas, nebulosa, montanhas em camadas,
 * bloom e uma cruz de luz ao fundo. A rolagem conduz a câmera pela cena.
 */
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { Play } from 'lucide-react'
import { img, social } from '@/data'

const phases = [
  { kicker: 'Igreja Evangélica', title: ['Comunidade', 'de Jesus'], lines: ['Uma igreja no Imirim, em São Paulo,', 'de portas abertas pra você.'] },
  { kicker: 'Nossa missão', title: ['Vidas', 'transformadas'], lines: ['Anunciamos o Plano de Salvação', 'e ensinamos a Bíblia em cada culto.'] },
]

export function HorizonHero() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef(0)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current!
    const isMobile = window.innerWidth < 768
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x07060a, 0.00025)

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000)
    camera.position.set(0, 30, 300)

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.6

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    // no celular a cruz ocupa mais da tela: bloom mais contido para ela não virar uma mancha
    const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2), isMobile ? 0.55 : 0.9, isMobile ? 0.35 : 0.5, 0.82)
    composer.addPass(bloom)

    const disposables: { dispose: () => void }[] = []

    // ---- Estrelas
    const stars: THREE.Points[] = []
    const starCount = isMobile ? 1800 : 4500
    for (let i = 0; i < 3; i++) {
      const geo = new THREE.BufferGeometry()
      const pos = new Float32Array(starCount * 3)
      const col = new Float32Array(starCount * 3)
      const size = new Float32Array(starCount)
      for (let j = 0; j < starCount; j++) {
        const r = 200 + Math.random() * 800
        const t = Math.random() * Math.PI * 2
        const p = Math.acos(Math.random() * 2 - 1)
        pos.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p)], j * 3)
        const c = new THREE.Color()
        const k = Math.random()
        if (k < 0.7) c.setHSL(0.1, 0.2, 0.85 + Math.random() * 0.15)
        else if (k < 0.92) c.setHSL(0.09, 0.8, 0.7)
        else c.setHSL(0.54, 0.8, 0.75)
        col.set([c.r, c.g, c.b], j * 3)
        size[j] = Math.random() * 2 + 0.5
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
      geo.setAttribute('size', new THREE.BufferAttribute(size, 1))
      const mat = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 }, depth: { value: i } },
        vertexShader: /* glsl */ `
          attribute float size; attribute vec3 color; varying vec3 vColor;
          uniform float time; uniform float depth;
          void main() {
            vColor = color; vec3 p = position;
            float a = time * 0.04 * (1.0 - depth * 0.3);
            p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = size * (300.0 / -mv.z) * (0.8 + 0.4 * sin(time * 2.0 + position.x));
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 vColor;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            gl_FragColor = vec4(vColor, 1.0 - smoothstep(0.0, 0.5, d));
          }`,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const pts = new THREE.Points(geo, mat)
      scene.add(pts)
      stars.push(pts)
      disposables.push(geo, mat)
    }

    // ---- Nebulosa (cores da marca: âmbar + ciano)
    const nebGeo = new THREE.PlaneGeometry(8000, 4000, 80, 80)
    const nebMat = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color(0xff710c) },
        color2: { value: new THREE.Color(0x2dceff) },
        opacity: { value: 0.28 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv; varying float vE; uniform float time;
        void main() {
          vUv = uv; vec3 p = position;
          float e = sin(p.x * 0.01 + time) * cos(p.y * 0.01 + time) * 20.0;
          p.z += e; vE = e;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 color1; uniform vec3 color2; uniform float opacity; uniform float time;
        varying vec2 vUv; varying float vE;
        void main() {
          float m = sin(vUv.x * 10.0 + time) * cos(vUv.y * 10.0 + time);
          vec3 c = mix(color1, color2, smoothstep(-0.2, 1.0, m));
          float a = opacity * (1.0 - length(vUv - 0.5) * 2.0) * (1.0 + vE * 0.01);
          gl_FragColor = vec4(c, a);
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const nebula = new THREE.Mesh(nebGeo, nebMat)
    nebula.position.z = -1050
    scene.add(nebula)
    disposables.push(nebGeo, nebMat)

    // ---- Cruz de luz
    const crossBaseY = 175
    const crossGroup = new THREE.Group()
    const crossHot = isMobile ? new THREE.Color(1.5, 1.12, 0.72) : new THREE.Color(2.4, 1.7, 1.0)
    const crossFlat = new THREE.Color(1.0, 0.93, 0.8)
    const crossMat = new THREE.MeshBasicMaterial({ color: crossHot.clone() })
    const vGeo = new THREE.BoxGeometry(9, 120, 9)
    const hGeo = new THREE.BoxGeometry(72, 9, 9)
    const vBar = new THREE.Mesh(vGeo, crossMat)
    const hBar = new THREE.Mesh(hGeo, crossMat)
    hBar.position.y = 26
    crossGroup.add(vBar, hBar)
    // halo
    const haloGeo = new THREE.PlaneGeometry(700, 700)
    const haloMat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, intensity: { value: 1 }, rayAmt: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);} `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; uniform float time; uniform float intensity; uniform float rayAmt;
        void main() {
          vec2 p = vUv - 0.5; float d = length(p);
          float glow = pow(max(0.0, 1.0 - d * 2.0), 3.0);
          float ang = atan(p.y, p.x);
          float rays = pow(abs(sin(ang * 8.0 + time * 0.15)), 18.0) * pow(max(0.0, 1.0 - d * 2.0), 1.5) * 0.5 * rayAmt;
          vec3 c = vec3(1.0, 0.72, 0.38) * (glow + rays) * intensity;
          gl_FragColor = vec4(c, (glow + rays) * 0.9 * intensity);
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    halo.position.set(0, 20, -5)
    crossGroup.add(halo)
    // aura com o formato da cruz: dá luz própria à cruz mesmo quando o bloom está desligado
    const auraGeo = new THREE.PlaneGeometry(320, 320)
    const auraMat = new THREE.ShaderMaterial({
      uniforms: { intensity: { value: 1 }, time: { value: 0 } },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);} `,
      fragmentShader: /* glsl */ `
        varying vec2 vP; uniform float intensity; uniform float time;
        float sdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
        void main() {
          float d = min(sdBox(vP, vec2(4.5, 60.0)), sdBox(vP - vec2(0.0, 26.0), vec2(36.0, 4.5)));
          d = max(d, 0.0);
          float core = exp(-d / 2.5) * 0.9;
          float near = exp(-d / 9.0) * 0.55;
          float far = exp(-d / 38.0) * 0.35 * (0.9 + 0.1 * sin(time * 1.7));
          vec3 col = vec3(1.0, 0.95, 0.85) * core + vec3(1.0, 0.74, 0.4) * near + vec3(1.0, 0.5, 0.18) * far;
          float a = (core + near + far) * intensity;
          gl_FragColor = vec4(col * intensity, a);
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const aura = new THREE.Mesh(auraGeo, auraMat)
    aura.position.z = 6 // na frente das barras: o miolo da cruz fica incandescente
    aura.renderOrder = 2
    crossGroup.add(aura)
    crossGroup.position.set(0, 60, -420)
    scene.add(crossGroup)
    disposables.push(crossMat, vGeo, hGeo, haloGeo, haloMat, auraGeo, auraMat)

    // ---- Montanhas
    const mountains: THREE.Mesh[] = []
    const layers = [
      { z: -50, h: 60, color: 0x0c0910, op: 1 },
      { z: -100, h: 80, color: 0x1a1016, op: 0.9 },
      { z: -150, h: 100, color: 0x2a1818, op: 0.7 },
      { z: -200, h: 120, color: 0x3d2219, op: 0.5 },
    ]
    layers.forEach((l, index) => {
      const pts: THREE.Vector2[] = []
      const seg = 50
      for (let i = 0; i <= seg; i++) {
        const x = (i / seg - 0.5) * 1000
        const y = Math.sin(i * 0.1 + index) * l.h + Math.sin(i * 0.05) * l.h * 0.5 + Math.random() * l.h * 0.2 - 100
        pts.push(new THREE.Vector2(x, y))
      }
      pts.push(new THREE.Vector2(5000, -300), new THREE.Vector2(-5000, -300))
      const geo = new THREE.ShapeGeometry(new THREE.Shape(pts))
      const mat = new THREE.MeshBasicMaterial({ color: l.color, transparent: true, opacity: l.op, side: THREE.DoubleSide })
      const m = new THREE.Mesh(geo, mat)
      m.position.z = l.z
      scene.add(m)
      mountains.push(m)
      disposables.push(geo, mat)
    })

    // ---- Brasas subindo
    const emberCount = isMobile ? 150 : 400
    const emberGeo = new THREE.BufferGeometry()
    const ePos = new Float32Array(emberCount * 3)
    for (let i = 0; i < emberCount; i++) ePos.set([(Math.random() - 0.5) * 600, Math.random() * 300 - 50, -Math.random() * 400], i * 3)
    emberGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3))
    const emberMat = new THREE.PointsMaterial({ color: 0xffb060, size: 1.6, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })
    const embers = new THREE.Points(emberGeo, emberMat)
    scene.add(embers)
    disposables.push(emberGeo, emberMat)

    // ---- Loop
    const smooth = { x: 0, y: 30, z: 300 }
    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(wrapRef.current!)

    // qualidade adaptativa: se a máquina não aguenta, reduz resolução e desliga o bloom
    let quality = 2
    let frames = 0
    let last = performance.now()
    let acc = 0
    const degrade = () => {
      quality--
      if (quality === 1) renderer.setPixelRatio(1)
      if (quality === 0) {
        bloom.enabled = false
        renderer.setPixelRatio(0.75)
      }
      composer.setPixelRatio(renderer.getPixelRatio())
      composer.setSize(window.innerWidth, window.innerHeight)
      canvasRef.current?.setAttribute('data-quality', String(quality))
    }

    const animate = () => {
      raf = requestAnimationFrame(animate)
      if (!visible) return
      const nowMs = performance.now()
      const dt = nowMs - last
      last = nowMs
      if (quality > 0 && frames < 200) {
        frames++
        if (frames > 10) acc += dt
        if (frames === 50) {
          if (acc / 40 > 30) degrade()
          frames = 10
          acc = 0
        }
      }
      const time = nowMs * 0.001
      const p = progressRef.current

      stars.forEach((s) => ((s.material as THREE.ShaderMaterial).uniforms.time.value = time))
      nebMat.uniforms.time.value = time * 0.5
      haloMat.uniforms.time.value = time
      const pulse = Math.sin(time * 1.5) * 0.08
      haloMat.uniforms.intensity.value = (0.75 + p * 0.9 + pulse) * (bloom.enabled ? 1 : 1.25)
      haloMat.uniforms.rayAmt.value = bloom.enabled ? 1 : 0.55
      auraMat.uniforms.time.value = time
      auraMat.uniforms.intensity.value = (bloom.enabled ? 0.08 : 0.85) * (1 + p * 0.4 + pulse)

      // câmera: aproxima da cruz conforme rola
      const tz = 300 - p * 520
      const ty = 30 + p * 25 - mouse.current.y * 12
      const tx = mouse.current.x * 25
      smooth.x += (tx - smooth.x) * 0.04
      smooth.y += (ty - smooth.y) * 0.04
      smooth.z += (tz - smooth.z) * 0.05
      camera.position.set(smooth.x + Math.sin(time * 0.1) * 2, smooth.y + Math.cos(time * 0.15), smooth.z)
      camera.lookAt(0, 30, -600)

      crossGroup.position.y = crossBaseY + p * 10 + Math.sin(time * 0.6) * 2
      crossGroup.rotation.y = Math.sin(time * 0.3) * 0.15

      mountains.forEach((m, i) => {
        const f = 1 + i * 0.5
        m.position.x = Math.sin(time * 0.1) * 2 * f
        m.position.y = 50 + Math.cos(time * 0.15) * f - p * (i + 1) * 30
        ;(m.material as THREE.MeshBasicMaterial).opacity = layers[i].op * (1 - Math.max(0, p - 0.6) * 1.8)
      })

      const arr = emberGeo.attributes.position.array as Float32Array
      for (let i = 0; i < emberCount; i++) {
        arr[i * 3 + 1] += 0.15 + (i % 7) * 0.03
        arr[i * 3] += Math.sin(time + i) * 0.05
        if (arr[i * 3 + 1] > 260) arr[i * 3 + 1] = -60
      }
      emberGeo.attributes.position.needsUpdate = true

      crossMat.color.copy(bloom.enabled ? crossHot : crossFlat)
      if (bloom.enabled) composer.render()
      else renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      composer.setSize(window.innerWidth, window.innerHeight)
    }
    const onMouse = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => {
      const el = wrapRef.current!
      const max = el.offsetHeight - window.innerHeight
      const p = Math.min(Math.max(-el.getBoundingClientRect().top / max, 0), 1)
      progressRef.current = p
      setProgress(p)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMouse)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // entrada
    gsap.ticker.lagSmoothing(0)
    const ctx = gsap.context(() => {
    const tl = gsap.timeline({ delay: 0.2 })
    tl.from('.hero-kicker', { y: 30, opacity: 0, duration: 1, ease: 'power3.out' })
      .from('.p0 .title-char', { y: 160, opacity: 0, rotateX: -80, duration: 1.4, stagger: 0.035, ease: 'power4.out' }, '-=0.6')
      .from('.p0 .subtitle-line', { y: 40, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }, '-=0.9')
      .fromTo('.hero-cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    tl.from('.hero-logo', { scale: 0.6, opacity: 0, rotate: -12, duration: 1.3, ease: 'power3.out' }, 0.35)
    }, wrapRef)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ctx.revert()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMouse)
      window.removeEventListener('scroll', onScroll)
      disposables.forEach((d) => d.dispose())
      composer.dispose()
      renderer.dispose()
    }
  }, [])

  const split = (t: string, cls = '') => t.split('').map((c, i) => <span key={i} className={`title-char ${cls}`}>{c === ' ' ? ' ' : c}</span>)

  // opacidade de cada fase
  const op0 = 1 - Math.min(1, Math.max(0, (progress - 0.25) / 0.2))
  const op1 = Math.min(1, Math.max(0, (progress - 0.5) / 0.2))

  return (
    <div ref={wrapRef} id="inicio" className="relative h-[260vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#07060a_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

        <div ref={contentRef} className="relative z-10 h-full px-6 text-center">
          {phases.map((ph, i) => (
            <div
              key={i}
              className={`p${i} absolute inset-x-0 bottom-[12vh] flex flex-col items-center px-0 sm:px-6 md:bottom-[10vh]`}
              style={{
                opacity: i === 0 ? op0 : op1,
                transform: `translateY(${i === 0 ? -progress * 120 : (1 - op1) * 60}px) scale(${i === 0 ? 1 + progress * 0.15 : 0.95 + op1 * 0.05})`,
                filter: (i === 0 ? 1 - op0 : 1 - op1) > 0.02 ? `blur(${(i === 0 ? 1 - op0 : 1 - op1) * 12}px)` : undefined,
                pointerEvents: (i === 0 ? op0 : op1) > 0.5 ? 'auto' : 'none',
              }}
            >
              <span className="hero-kicker mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-night/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold shadow-[0_6px_24px_-8px_rgba(0,0,0,0.8)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> {ph.kicker}
              </span>
              <div className="flex items-center gap-[0.25em] text-[min(3rem,calc((100vw-3rem)/6.7))] md:text-[clamp(3rem,9vw,8rem)]">
                {i === 0 && (
                  <img
                    src={img.logo}
                    alt=""
                    width={256}
                    height={256}
                    fetchPriority="high"
                    className="hero-logo h-[1.5em] w-[1.5em] shrink-0 drop-shadow-[0_0_0.25em_rgba(245,180,83,0.45)]"
                  />
                )}
                <h1 className="font-display font-medium leading-[0.85] tracking-tight [perspective:600px]">
                  <span className="block">{split(ph.title[0])}</span>
                  <span className="block italic">{split(ph.title[1], 'text-gradient-gold title-char-gradient')}</span>
                </h1>
              </div>
              <div className="mt-8 space-y-1 text-[15px] text-cream/75 min-[360px]:text-base md:text-xl">
                {ph.lines.map((l) => (
                  <p key={l} className="subtitle-line">{l}</p>
                ))}
              </div>
              {i === 0 && (
                <div className="hero-cta mt-10 flex flex-wrap items-center justify-center gap-3">
                  <a href="#cultos" className="group relative overflow-hidden rounded-full bg-gradient-to-r from-gold to-ember px-7 py-3.5 text-sm font-semibold text-night shadow-[0_0_40px_-5px_rgba(255,113,12,0.7)] transition hover:scale-[1.03]">
                    <span className="relative z-10">Horários dos cultos</span>
                    <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 group-hover:translate-x-full" />
                  </a>
                  <a href={social.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/10">
                    <Play className="h-4 w-4 fill-current" /> Assista no YouTube
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
