/**
 * Lampião a querosene em 3D (three.js): tanque e tampa de metal envelhecido,
 * detalhes em latão, globo de vidro, grade de proteção, tubos laterais,
 * alça, pavio e uma chama em shader que tremula e ilumina a peça.
 * Balança de leve e reage ao mouse. Só renderiza quando está na tela.
 */
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const V = (x: number, y: number) => new THREE.Vector2(x, y)

export function Lantern({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current!
    const isMobile = window.innerWidth < 768
    const w = () => Math.max(1, host.clientWidth)
    const h = () => Math.max(1, host.clientHeight)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75))
    renderer.setSize(w(), h())
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.outputColorSpace = THREE.SRGBColorSpace
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex
    scene.environmentIntensity = 0.35

    const camera = new THREE.PerspectiveCamera(32, w() / h(), 0.1, 100)
    camera.position.set(0, 1.35, 8.4)
    camera.lookAt(0, 1.25, 0)

    const disposables: { dispose: () => void }[] = [envTex, pmrem]
    const keep = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o)

    // ---------- materiais
    const iron = keep(new THREE.MeshStandardMaterial({ color: 0x23201d, metalness: 0.85, roughness: 0.42 }))
    const brass = keep(new THREE.MeshStandardMaterial({ color: 0xb98a45, metalness: 1, roughness: 0.28 }))
    const darkBrass = keep(new THREE.MeshStandardMaterial({ color: 0x6e4f27, metalness: 1, roughness: 0.4 }))
    const glass = keep(
      new THREE.MeshPhysicalMaterial({
        color: 0xffd9a0,
        emissive: 0xff8a2a,
        emissiveIntensity: 0.18,
        metalness: 0,
        roughness: 0.04,
        transparent: true,
        opacity: 0.14,
        envMapIntensity: 1.4,
        specularIntensity: 1,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    )

    // pivô no topo (para balançar pendurado)
    const pivot = new THREE.Group()
    pivot.position.y = 3.35
    scene.add(pivot)
    const lantern = new THREE.Group()
    lantern.position.y = -3.35
    pivot.add(lantern)

    const lathe = (pts: THREE.Vector2[], mat: THREE.Material, seg = 64) => {
      const g = keep(new THREE.LatheGeometry(pts, seg))
      const m = new THREE.Mesh(g, mat)
      lantern.add(m)
      return m
    }

    // ---------- tanque (base)
    lathe(
      [V(0, 0), V(0.82, 0), V(0.9, 0.03), V(0.95, 0.1), V(0.97, 0.22), V(0.94, 0.36), V(0.86, 0.44), V(0.7, 0.5), V(0.5, 0.53), V(0, 0.53)],
      iron,
    )
    // aro do tanque e anel do vidro em latão
    const torus = (r: number, t: number, y: number, mat: THREE.Material) => {
      const m = new THREE.Mesh(keep(new THREE.TorusGeometry(r, t, 16, 96)), mat)
      m.rotation.x = Math.PI / 2
      m.position.y = y
      lantern.add(m)
      return m
    }
    torus(0.965, 0.025, 0.22, brass)
    torus(0.9, 0.018, 0.05, darkBrass)
    // galeria que segura o globo
    lathe([V(0.42, 0.5), V(0.56, 0.5), V(0.6, 0.56), V(0.6, 0.66), V(0.5, 0.68), V(0.42, 0.68)], brass)
    // tampa de abastecimento
    const cap = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.09, 0.1, 0.08, 24)), brass)
    cap.position.set(0.62, 0.55, 0.25)
    lantern.add(cap)

    // queimador + pavio
    lathe([V(0, 0.66), V(0.2, 0.66), V(0.18, 0.78), V(0.12, 0.84), V(0, 0.84)], darkBrass)
    const wick = new THREE.Mesh(keep(new THREE.BoxGeometry(0.16, 0.08, 0.03)), keep(new THREE.MeshStandardMaterial({ color: 0x1a120c, roughness: 1 })))
    wick.position.y = 0.87
    lantern.add(wick)
    const knob = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20)), brass)
    knob.rotation.z = Math.PI / 2
    knob.position.set(0.5, 0.74, 0)
    lantern.add(knob)
    const stem = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 8)), brass)
    stem.rotation.z = Math.PI / 2
    stem.position.set(0.34, 0.74, 0)
    lantern.add(stem)

    // ---------- globo de vidro
    const globePts: THREE.Vector2[] = []
    for (let i = 0; i <= 24; i++) {
      const t = i / 24
      const y = 0.66 + t * 1.5
      const r = 0.44 + Math.sin(t * Math.PI) * 0.3 - (t > 0.85 ? (t - 0.85) * 0.6 : 0)
      globePts.push(V(r, y))
    }
    const globe = lathe(globePts, glass)
    globe.renderOrder = 2

    // ---------- grade de proteção
    const guardCount = 5
    for (let k = 0; k < guardCount; k++) {
      const a = (k / guardCount) * Math.PI * 2 + 0.3
      const pts = globePts.filter((_, i) => i % 3 === 0).map((p) => new THREE.Vector3(Math.cos(a) * (p.x + 0.07), p.y, Math.sin(a) * (p.x + 0.07)))
      const g = keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.014, 8))
      lantern.add(new THREE.Mesh(g, iron))
    }
    torus(0.58, 0.016, 1.0, iron)
    torus(0.81, 0.018, 1.41, iron)
    torus(0.58, 0.016, 1.84, iron)

    // ---------- tampa superior / chaminé
    lathe(
      [V(0.36, 2.12), V(0.62, 2.16), V(0.7, 2.22), V(0.62, 2.34), V(0.42, 2.46), V(0.26, 2.54), V(0.2, 2.6), V(0.2, 2.72), V(0.26, 2.76), V(0.1, 2.82), V(0, 2.84)],
      iron,
    )
    torus(0.66, 0.02, 2.2, brass)
    // respiros da chaminé
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2
      const vent = new THREE.Mesh(keep(new THREE.BoxGeometry(0.05, 0.08, 0.02)), keep(new THREE.MeshBasicMaterial({ color: 0x3a1c08 })))
      vent.position.set(Math.cos(a) * 0.205, 2.66, Math.sin(a) * 0.205)
      vent.rotation.y = -a + Math.PI / 2
      lantern.add(vent)
    }

    // ---------- tubos laterais (lampião "furacão")
    ;[-1, 1].forEach((side) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.78, 0.42, 0),
        new THREE.Vector3(side * 0.98, 0.62, 0),
        new THREE.Vector3(side * 1.02, 1.4, 0),
        new THREE.Vector3(side * 0.98, 2.05, 0),
        new THREE.Vector3(side * 0.66, 2.24, 0),
      ])
      lantern.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 64, 0.045, 12)), iron))
      // pino da alça
      const pin = new THREE.Mesh(keep(new THREE.SphereGeometry(0.06, 16, 16)), brass)
      pin.position.set(side * 1.03, 1.7, 0)
      lantern.add(pin)
    })

    // ---------- alça
    const bail = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.03, 1.7, 0),
      new THREE.Vector3(-1.08, 2.4, 0),
      new THREE.Vector3(-0.75, 3.05, 0),
      new THREE.Vector3(0, 3.3, 0),
      new THREE.Vector3(0.75, 3.05, 0),
      new THREE.Vector3(1.08, 2.4, 0),
      new THREE.Vector3(1.03, 1.7, 0),
    ])
    const bailMesh = new THREE.Mesh(keep(new THREE.TubeGeometry(bail, 96, 0.022, 8)), iron)
    bailMesh.rotation.y = 0.35
    lantern.add(bailMesh)
    const ring = new THREE.Mesh(keep(new THREE.TorusGeometry(0.1, 0.02, 12, 32)), brass)
    ring.position.y = 3.38
    lantern.add(ring)

    // ---------- chama (shader)
    const flameGeo = keep(
      new THREE.LatheGeometry(
        Array.from({ length: 20 }, (_, i) => {
          const t = i / 19
          return V(Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * (1 - t) * 0.13 + 0.0001, t * 0.62)
        }),
        32,
      ),
    )
    const flameMat = keep(
      new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 }, lean: { value: 0 } },
        vertexShader: /* glsl */ `
          uniform float time; uniform float lean; varying float vH; varying vec3 vN; varying vec3 vView;
          void main() {
            vec3 p = position; vH = p.y / 0.62;
            float f = sin(time * 9.0 + p.y * 12.0) * 0.012 + sin(time * 17.0) * 0.006;
            p.x += (f + lean * 0.25) * vH * vH;
            p.z += cos(time * 7.0 + p.y * 9.0) * 0.008 * vH;
            p.y *= 1.0 + sin(time * 6.0) * 0.04 + sin(time * 13.0) * 0.02;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vN = normalize(normalMatrix * normal); vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          varying float vH; varying vec3 vN; varying vec3 vView;
          void main() {
            float fres = pow(1.0 - abs(dot(vN, vView)), 1.6);
            vec3 core = vec3(1.0, 0.95, 0.8);
            vec3 mid = vec3(1.0, 0.62, 0.18);
            vec3 base = vec3(0.25, 0.45, 1.0);
            vec3 c = mix(core, mid, smoothstep(0.0, 0.9, fres + vH * 0.5));
            c = mix(base, c, smoothstep(0.0, 0.18, vH));
            float a = (1.0 - fres * 0.6) * (1.0 - smoothstep(0.75, 1.0, vH));
            gl_FragColor = vec4(c * 3.0, a);
          }`,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    const flame = new THREE.Mesh(flameGeo, flameMat)
    flame.position.y = 0.88
    flame.renderOrder = 3
    flame.scale.setScalar(1.35)
    lantern.add(flame)

    // brilho em volta da chama
    const glowCanvas = document.createElement('canvas')
    glowCanvas.width = glowCanvas.height = 256
    const g = glowCanvas.getContext('2d')!
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    grd.addColorStop(0, 'rgba(255,220,150,1)')
    grd.addColorStop(0.15, 'rgba(255,170,70,0.55)')
    grd.addColorStop(0.45, 'rgba(255,120,30,0.12)')
    grd.addColorStop(1, 'rgba(255,100,20,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, 256, 256)
    const glowTex = keep(new THREE.CanvasTexture(glowCanvas))
    const glowMat = keep(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    const glow = new THREE.Sprite(glowMat)
    glow.position.y = 1.2
    glow.scale.set(3.6, 3.6, 1)
    lantern.add(glow)
    const haloMat = keep(glowMat.clone())
    haloMat.opacity = 0.5
    const halo = new THREE.Sprite(haloMat)
    halo.position.y = 1.25
    halo.scale.set(3.4, 3.4, 1)
    lantern.add(halo)

    // ---------- luzes
    const flameLight = new THREE.PointLight(0xffa64d, 6, 8, 1.6)
    flameLight.position.y = 1.15
    lantern.add(flameLight)
    scene.add(new THREE.AmbientLight(0xffe7cc, 0.15))
    const rim = new THREE.DirectionalLight(0x8fd8ff, 1.1)
    rim.position.set(-5, 4, -4)
    scene.add(rim)
    const key = new THREE.DirectionalLight(0xffd2a0, 0.6)
    key.position.set(4, 3, 5)
    scene.add(key)

    // ---------- poeira dourada
    const N = isMobile ? 120 : 260
    const dustGeo = keep(new THREE.BufferGeometry())
    const dpos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) dpos.set([(Math.random() - 0.5) * 3.6, Math.random() * 3.8 - 0.3, (Math.random() - 0.5) * 3], i * 3)
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3))
    const dustMat = keep(new THREE.PointsMaterial({ color: 0xffd59a, size: 0.025, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }))
    scene.add(new THREE.Points(dustGeo, dustMat))

    // ---------- interação / loop
    const target = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '100px' })
    io.observe(host)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let rotY = 0
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const t = reduce ? 0 : performance.now() * 0.001

      const sway = Math.sin(t * 0.9) * 0.05 + target.x * 0.04
      pivot.rotation.z = sway
      pivot.rotation.x = Math.cos(t * 0.7) * 0.025
      rotY += (target.x * 0.6 + Math.sin(t * 0.25) * 0.35 - rotY) * 0.04
      lantern.rotation.y = rotY

      flameMat.uniforms.time.value = t
      flameMat.uniforms.lean.value = -sway * 2
      const flicker = 1 + Math.sin(t * 11) * 0.06 + Math.sin(t * 23.7) * 0.04 + Math.sin(t * 5.3) * 0.05
      flameLight.intensity = 6 * flicker
      glowMat.opacity = Math.min(1, 0.95 * flicker)
      glass.emissiveIntensity = 0.18 * flicker
      glow.scale.setScalar(3.6 * (0.97 + (flicker - 1) * 0.8))

      const arr = dustGeo.attributes.position.array as Float32Array
      for (let i = 0; i < N; i++) {
        arr[i * 3 + 1] += 0.002 + (i % 5) * 0.0006
        arr[i * 3] += Math.sin(t * 0.5 + i) * 0.0008
        if (arr[i * 3 + 1] > 3.5) arr[i * 3 + 1] = -0.3
      }
      dustGeo.attributes.position.needsUpdate = true

      camera.position.y = 1.35 - target.y * 0.25
      camera.lookAt(0, 1.25, 0)
      renderer.render(scene, camera)
    }
    loop()

    const ro = new ResizeObserver(() => {
      renderer.setSize(w(), h())
      camera.aspect = w() / h()
      camera.updateProjectionMatrix()
    })
    ro.observe(host)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={ref} className={className} aria-hidden="true" />
}

export default Lantern
