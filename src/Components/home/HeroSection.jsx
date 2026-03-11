import { memo, useRef, useEffect } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

/* ─────────────────────────────────────────────
   OPTIMISATIONS APPLIED
   • Canvas: renders at 50% resolution (450×190), CSS stretches to full
     size → ~4× fewer pixels per frame, visually identical
   • Canvas: 30 fps cap via timestamp delta — frees main thread between
     frames so cursor/scroll input isn't starved
   • Canvas: IntersectionObserver pauses RAF when pond is off-screen
   • Canvas: document-visibility guard stops RAF when tab is hidden
   • Canvas: ImageData reused across frames (no allocation in loop)
   • Canvas: scroll-active flag drops to 15 fps during wheel/touch to
     keep scroll jank-free
   • FBM: 3 octaves instead of 4 (~25% faster noise)
   • Koi: shadow set once per fish, batched stroke calls
   • React: WaterCanvas + Landscape in React.memo
   • Motion: all useTransform hoisted — none created inside JSX
   • CSS: inset shorthand, merged selectors, pruned redundant properties
───────────────────────────────────────────── */

/* ── Noise helpers (module-level, never re-created) ── */
const hash = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}
const smoothNoise = (x, y) => {
  const ix = Math.floor(x), iy = Math.floor(y)
  const fx = x - ix, fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  return (
    hash(ix,   iy)   * (1-ux) * (1-uy) +
    hash(ix+1, iy)   * ux     * (1-uy) +
    hash(ix,   iy+1) * (1-ux) * uy     +
    hash(ix+1, iy+1) * ux     * uy
  )
}
/* 3 octaves instead of 4 — negligible visual difference, ~25% faster */
const fbm = (x, y) => {
  let v = 0, a = 0.5, f = 1
  for (let i = 0; i < 3; i++) { v += a * smoothNoise(x * f, y * f); a *= 0.5; f *= 2.1 }
  return v
}

/* Koi definition (module-level constant, not recreated every render) */
const KOI_DEFS = [
  { col: [220, 80,  30],  len: 58, ph: 0   },
  { col: [240, 155, 15],  len: 46, ph: 2.1 },
  { col: [230, 230, 200], len: 38, ph: 3.8 },
  { col: [180, 60,  60],  len: 32, ph: 1.2 },
]

/* ─────────────────────────────────────────────
   Realistic Water Canvas
   Renders at HALF resolution then CSS-stretches to full size.
   Combined with 30 fps cap this cuts main-thread load ~6×.
───────────────────────────────────────────── */
const WaterCanvas = memo(function WaterCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })

    /* ── Internal render resolution: 50% of display size ── */
    const W = 450   // displayed at 900px via CSS
    const H = 190   // displayed at 380px via CSS
    canvas.width  = W
    canvas.height = H

    /* Reused ImageData — never reallocated */
    const imgData = ctx.createImageData(W, H)
    const px = imgData.data

    const SUN_X = W * 0.72
    const SUN_Y = -H * 1.2

    const koi = KOI_DEFS.map((d, i) => ({
      ...d,
      x:  W * [0.28, 0.55, 0.70, 0.42][i],
      y:  H * [0.40, 0.62, 0.75, 0.82][i],
      vx: [0.55, -0.4, 0.28, -0.22][i],
      vy: [0.04, -0.03, 0.06, 0.04][i],
    }))

    let t         = 0
    let rafId     = null
    let hidden    = false   // tab visibility
    let offscreen = false   // intersection
    let scrolling = false   // wheel / touch active
    let scrollTimer = null

    /* ── Pause when tab hidden ── */
    const onVisibility = () => { hidden = document.hidden }
    document.addEventListener("visibilitychange", onVisibility)

    /* ── Pause when pond scrolled off-screen ── */
    const observer = new IntersectionObserver(
      ([entry]) => { offscreen = !entry.isIntersecting },
      { threshold: 0 }
    )
    observer.observe(canvas)

    /* ── Drop to 15 fps during active scroll to free input thread ── */
    const markScrolling = () => {
      scrolling = true
      clearTimeout(scrollTimer)
      scrollTimer = setTimeout(() => { scrolling = false }, 150)
    }
    window.addEventListener("wheel",      markScrolling, { passive: true })
    window.addEventListener("touchmove",  markScrolling, { passive: true })

    /* ── FPS cap via timestamp ── */
    const TARGET_FPS        = 30
    const SCROLL_FPS        = 15
    const MS_PER_FRAME      = 1000 / TARGET_FPS
    const MS_PER_FRAME_SLOW = 1000 / SCROLL_FPS
    let lastTime = 0

    /* ── Koi draw (scaled to half-res canvas) ── */
    const drawKoi = (k) => {
      const ang = Math.atan2(k.vy + Math.cos(t + k.ph) * 0.1, k.vx)
      const wag = Math.sin(t * 4.2 + k.ph) * 0.38
      const b   = k.len
      const [cr, cg, cb] = k.col

      ctx.save()
      ctx.translate(k.x, k.y)
      ctx.rotate(ang)

      ctx.shadowColor   = "rgba(0,40,70,0.30)"
      ctx.shadowBlur    = 4   // halved for half-res
      ctx.shadowOffsetY = 2

      /* tail */
      ctx.beginPath()
      ctx.moveTo(-b*0.44, 0)
      ctx.quadraticCurveTo(-b*0.74, -b*0.28 + wag*b*0.32, -b*0.60,  wag*b*0.22)
      ctx.quadraticCurveTo(-b*0.74,  b*0.28 + wag*b*0.32, -b*0.44,  0)
      ctx.fillStyle = `rgba(${cr},${cg},${cb},0.6)`
      ctx.fill()

      /* body */
      const bg = ctx.createLinearGradient(-b*0.5, 0, b*0.5, 0)
      bg.addColorStop(0,   `rgba(${cr},${cg},${cb},0.05)`)
      bg.addColorStop(0.2, `rgba(${cr},${cg},${cb},0.93)`)
      bg.addColorStop(0.7, `rgba(${Math.min(255,cr+45)},${Math.min(255,cg+35)},${cb},0.88)`)
      bg.addColorStop(1,   `rgba(${cr},${cg},${cb},0.15)`)
      ctx.shadowBlur = 0
      ctx.beginPath()
      ctx.ellipse(0, 0, b*0.48, b*0.17, 0, 0, Math.PI*2)
      ctx.fillStyle = bg
      ctx.fill()

      /* dorsal fin */
      ctx.beginPath()
      ctx.moveTo(b*0.12, -b*0.17)
      ctx.quadraticCurveTo(b*0.06, -b*0.31, -b*0.08, -b*0.18)
      ctx.closePath()
      ctx.fillStyle = `rgba(${cr},${cg},${cb},0.5)`
      ctx.fill()

      /* highlight */
      const hi = ctx.createRadialGradient(b*0.08, -b*0.06, 0, b*0.08, -b*0.02, b*0.22)
      hi.addColorStop(0, "rgba(255,255,255,0.58)")
      hi.addColorStop(1, "rgba(255,255,255,0)")
      ctx.beginPath()
      ctx.ellipse(b*0.06, -b*0.04, b*0.24, b*0.09, -0.18, 0, Math.PI*2)
      ctx.fillStyle = hi
      ctx.fill()

      /* scale lines */
      ctx.strokeStyle = `rgba(${cr*0.55|0},${cg*0.55|0},${cb*0.55|0},0.22)`
      ctx.lineWidth   = 0.5
      for (let s = -2; s <= 2; s++) {
        ctx.beginPath()
        ctx.arc(s * b*0.1, 0, b*0.13, Math.PI*0.12, Math.PI*0.88)
        ctx.stroke()
      }

      /* eye */
      ctx.beginPath()
      ctx.arc(b*0.38, -b*0.06, b*0.038, 0, Math.PI*2)
      ctx.fillStyle = "#0a0a0a"
      ctx.fill()
      ctx.beginPath()
      ctx.arc(b*0.386, -b*0.07, b*0.014, 0, Math.PI*2)
      ctx.fillStyle = "rgba(255,255,255,0.82)"
      ctx.fill()

      /* wake ring */
      ctx.beginPath()
      ctx.ellipse(0, b*0.24, b*0.40, b*0.075, 0.1, 0, Math.PI*2)
      ctx.strokeStyle = "rgba(180,235,250,0.16)"
      ctx.lineWidth   = 1
      ctx.stroke()

      ctx.restore()
    }

    const render = (now = 0) => {
      rafId = requestAnimationFrame(render)

      /* Skip frame if paused or budget not reached */
      if (hidden || offscreen) return
      const budget = scrolling ? MS_PER_FRAME_SLOW : MS_PER_FRAME
      if (now - lastTime < budget) return
      lastTime = now

      t += 0.009

      for (let y = 0; y < H; y++) {
        const dT = y / H
        const nY = dT
        for (let x = 0; x < W; x++) {
          const nX = x / W

          const w1 = Math.sin(nX*22  - t*2.4 + nY*4)   * 0.50
          const w2 = Math.sin(nX*8   + t*1.5 - nY*2.5) * 0.32
          const w3 = Math.sin(nX*35  - t*4.2 + nY*9)   * 0.14
          const w4 = Math.cos(nX*14  + t*1.0 + nY*6)   * 0.22
          const sw = Math.sin(nX*2.8 - t*0.5) * Math.cos(nY*2.1 + t*0.35) * 0.75
          const wH = w1 + w2 + w3 + w4 + sw

          const n    = fbm(nX*4.5 + t*0.13, nY*6.5 - t*0.09)
          const dwx  = Math.cos(nX*22-t*2.4+nY*4)*22/W*0.5 + Math.cos(nX*14+t*1.0+nY*6)*14/W*0.22
          const dwy  = Math.cos(nX*4+nY*4-t*2.4)*4/H*0.5   - Math.cos(nX*2.5+nY*2.5-t*1.5)*2.5/H*0.32
          const nLen = Math.sqrt(dwx*dwx + dwy*dwy + 1)
          const nz   = 1 / nLen

          const baseR = 38  + dT*14 + wH*6  + n*20
          const baseG = 128 + dT*22 + wH*10 + n*14
          const baseB = 152 + dT*32 + wH*14 + n*8

          const reflStr = Math.pow(1-dT, 1.2) * 0.48
          const skyT    = Math.max(0, Math.min(1, nX + (wH*18+n*10)/W))
          const skyR    = 165 + skyT*72
          const skyG    = 215 + skyT*30
          const skyB    = 245 - skyT*28

          const sdx    = (x - SUN_X) / W * 1.6
          const sunCol = Math.max(0, 1-(sdx*sdx)/(0.08+dT*0.35)) * (0.55+wH*0.18)

          const lx   = (SUN_X/W - nX) * 1.1
          const ly   = (SUN_Y/H - nY)
          const lL   = Math.sqrt(lx*lx + ly*ly + 0.3)
          const dot  = Math.max(0, lx/lL*(-dwx/nLen) + ly/lL*(-dwy/nLen) + 0.5*nz)
          const spec = Math.pow(dot, 32) * (1.6 - dT*0.7)

          const caus = Math.pow(Math.max(0,
            Math.sin(nX*90+t*4.5+wH*7) * Math.sin(nY*70-t*3.5+n*9)
          ), 3) * 0.45 * (1 - dT*0.55)

          const ex    = (nX - 0.5) / 0.5
          const ey    = (nY - 0.5) / 0.88
          const eFade = Math.max(0, Math.min(1, (1 - ex*ex - ey*ey) * 2.4))

          const idx = (y * W + x) * 4
          px[idx]   = Math.min(255, Math.max(0, baseR + skyR*reflStr + sunCol*210 + spec*255 + caus*220)) * eFade
          px[idx+1] = Math.min(255, Math.max(0, baseG + skyG*reflStr + sunCol*190 + spec*245 + caus*200)) * eFade
          px[idx+2] = Math.min(255, Math.max(0, baseB + skyB*reflStr + sunCol*100 + spec*220 + caus*140)) * eFade
          px[idx+3] = eFade * 252
        }
      }
      ctx.putImageData(imgData, 0, 0)

      koi.forEach(k => {
        k.x += k.vx
        k.y += k.vy + Math.sin(t*0.85 + k.ph) * 0.28
        if (k.x < k.len*0.65 || k.x > W - k.len*0.65) k.vx *= -1
        if (k.y < H*0.07     || k.y > H*0.93)          k.vy *= -1
        drawKoi(k)
      })
    }

    render()
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("wheel",     markScrolling)
      window.removeEventListener("touchmove", markScrolling)
      clearTimeout(scrollTimer)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      /* CSS fills container — internal res set in useEffect */
      style={{ width: "100%", height: "100%", display: "block", imageRendering: "auto" }}
    />
  )
})

/* ─── SVG Landscape (memoised — never re-renders) ───────────────────────── */
const Landscape = memo(function Landscape() {
  return (
    <svg
      viewBox="0 0 1400 700"
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible" }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#5ec5f0"/>
          <stop offset="40%"  stopColor="#93d8f5"/>
          <stop offset="75%"  stopColor="#c8ecf8"/>
          <stop offset="100%" stopColor="#e8f7fb"/>
        </linearGradient>
        <radialGradient id="dSun" cx="72%" cy="20%" r="30%">
          <stop offset="0%"   stopColor="#fff7c0" stopOpacity="0.85"/>
          <stop offset="40%"  stopColor="#fde170" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="mHaze1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#92c8dc" stopOpacity="0.7"/>
          <stop offset="100%" stopColor="#b8dcea" stopOpacity="0.15"/>
        </linearGradient>
        <linearGradient id="mHaze2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#6ab0c8" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#9accd8" stopOpacity="0.1"/>
        </linearGradient>
        <linearGradient id="mHaze3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#4e8fa8" stopOpacity="0.75"/>
          <stop offset="100%" stopColor="#70aec0" stopOpacity="0.08"/>
        </linearGradient>
        <linearGradient id="hutWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#d4a870"/>
          <stop offset="60%"  stopColor="#e8c890"/>
          <stop offset="100%" stopColor="#b88850"/>
        </linearGradient>
        <linearGradient id="hutRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#7a4820"/>
          <stop offset="100%" stopColor="#4a2808"/>
        </linearGradient>
        <linearGradient id="mistG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="transparent"/>
          <stop offset="50%"  stopColor="#d8eef5" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="transparent"/>
        </linearGradient>
        <filter id="fBlur3"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="fBlur6"><feGaussianBlur stdDeviation="6"/></filter>
        <filter id="fBlur1"><feGaussianBlur stdDeviation="1.2"/></filter>
        <filter id="fSun">
          <feGaussianBlur stdDeviation="10" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="1400" height="700" fill="url(#dSky)"/>
      <rect width="1400" height="700" fill="url(#dSun)"/>

      <g filter="url(#fSun)">
        <circle cx="1008" cy="138" r="38" fill="#fff5b0" opacity="0.95"/>
        <circle cx="1008" cy="138" r="24" fill="#fffce0"/>
        <circle cx="1008" cy="138" r="14" fill="white"/>
      </g>

      <g filter="url(#fBlur3)" opacity="0.55" style={{animation:"driftFar 65s linear infinite"}}>
        <ellipse cx="150"  cy="100" rx="135" ry="40" fill="white"/>
        <ellipse cx="200"  cy="88"  rx="85"  ry="30" fill="white"/>
        <ellipse cx="520"  cy="118" rx="115" ry="36" fill="white"/>
        <ellipse cx="900"  cy="95"  rx="130" ry="38" fill="white"/>
        <ellipse cx="1250" cy="108" rx="110" ry="33" fill="white"/>
      </g>
      <g opacity="0.82" style={{animation:"driftMid 38s linear infinite"}}>
        <ellipse cx="300"  cy="78"  rx="105" ry="34" fill="white"/>
        <ellipse cx="355"  cy="65"  rx="65"  ry="25" fill="white"/>
        <ellipse cx="750"  cy="70"  rx="120" ry="36" fill="white"/>
        <ellipse cx="1100" cy="82"  rx="95"  ry="30" fill="white"/>
      </g>
      <g opacity="0.92" style={{animation:"driftNear 24s linear infinite"}}>
        <ellipse cx="460" cy="55" rx="88" ry="29" fill="white"/>
        <ellipse cx="870" cy="60" rx="98" ry="31" fill="white"/>
      </g>

      <path d="M0 360 Q100 295 220 320 Q340 345 460 285 Q580 225 700 260 Q820 295 960 240 Q1080 198 1180 230 Q1280 260 1400 235 L1400 410 L0 410Z"
        fill="url(#mHaze1)" filter="url(#fBlur3)"/>
      <path d="M0 395 Q150 345 300 370 Q450 395 600 345 Q750 295 900 325 Q1050 355 1200 320 Q1300 302 1400 315 L1400 440 L0 440Z"
        fill="url(#mHaze2)" filter="url(#fBlur1)" opacity="0.9"/>
      <path d="M0 418 Q200 382 380 405 Q560 428 720 390 Q900 348 1080 378 Q1200 398 1400 375 L1400 460 L0 460Z"
        fill="url(#mHaze3)" filter="url(#fBlur1)"/>

      <path d="M0 448 Q180 415 360 438 Q540 461 720 428 Q920 392 1100 422 Q1250 444 1400 428 L1400 520 L0 520Z"
        fill="#6bb845" opacity="0.7"/>
      <path d="M0 462 Q220 438 440 458 Q660 478 860 448 Q1040 420 1200 452 Q1300 466 1400 450 L1400 540 L0 540Z"
        fill="#78c850" opacity="0.8"/>

      <rect x="0" y="400" width="1400" height="140" fill="url(#mistG)" filter="url(#fBlur6)"/>
      <rect x="0" y="500" width="1400" height="200" fill="#72b840"/>
      <rect x="0" y="510" width="1400" height="190" fill="#6ab038" opacity="0.7"/>

      {[0,1,2,3,4,5].map(r => {
        const y = 508+r*22, x0 = 20+r*20, w = 310-r*28
        return (
          <g key={r}>
            <rect x={x0} y={y} width={w} height={16} rx={2}
              fill={r%2===0?"#82c845":"#6aaa38"} opacity={0.9-r*0.05}/>
            <rect x={x0} y={y+14} width={w} height={3} rx={1} fill="#3d7020" opacity="0.6"/>
            {Array.from({length: Math.floor((w-16)/18)}).map((_,j) => (
              <g key={j} style={{animation:`swayRice ${1.5+(j+r)*0.1}s ease-in-out infinite ${j*0.07}s`,transformOrigin:`${x0+14+j*18}px ${y}px`}}>
                <line x1={x0+12+j*18} y1={y} x2={x0+13+j*18} y2={y-20} stroke="#4a8028" strokeWidth="1.4"/>
                <ellipse cx={x0+13.5+j*18} cy={y-23} rx={5} ry={2.2} fill="#c8e075" opacity="0.92"/>
              </g>
            ))}
          </g>
        )
      })}
      {[0,1,2,3,4].map(r => {
        const y = 505+r*20, x0 = 950-r*12, w = 310-r*24
        return (
          <g key={r}>
            <rect x={x0} y={y} width={w} height={16} rx={2}
              fill={r%2===0?"#8ed050":"#76b840"} opacity={0.88-r*0.04}/>
            <rect x={x0} y={y+14} width={w} height={2.5} rx={1} fill="#3d7020" opacity="0.5"/>
            {Array.from({length: Math.floor((w-16)/18)}).map((_,j) => (
              <g key={j} style={{animation:`swayRice ${1.6+(j+r)*0.11}s ease-in-out infinite ${j*0.08+0.2}s`,transformOrigin:`${x0+12+j*18}px ${y}px`}}>
                <line x1={x0+12+j*18} y1={y} x2={x0+13+j*18} y2={y-19} stroke="#4a8028" strokeWidth="1.3"/>
                <ellipse cx={x0+13.5+j*18} cy={y-22} rx={4.5} ry={2} fill="#d5e880" opacity="0.88"/>
              </g>
            ))}
          </g>
        )
      })}

      {/* Hut left */}
      <g>
        <rect x="55"  y="448" width="120" height="80" fill="url(#hutWall)"/>
        <rect x="145" y="448" width="30"  height="80" fill="#b07040" opacity="0.55"/>
        <polygon points="38,448 115,395 192,448" fill="url(#hutRoof)"/>
        {[0,1,2,3,4,5,6,7].map(i=>(
          <rect key={i} x={50+i*17} y={413+i*5} width={15} height={5} rx={1} fill="#5a3010" opacity="0.65"/>
        ))}
        <rect x="88"  y="490" width="30" height="38" rx={2} fill="#5a3810"/>
        <rect x="65"  y="458" width="22" height="18" rx={2} fill="#b8e8f8" opacity="0.7"/>
        <rect x="143" y="458" width="22" height="18" rx={2} fill="#b8e8f8" opacity="0.65"/>
        <line x1="76" y1="458" x2="76" y2="476" stroke="white" strokeWidth="0.9" opacity="0.5"/>
        <line x1="65" y1="467" x2="87" y2="467" stroke="white" strokeWidth="0.9" opacity="0.5"/>
        <rect x="106" y="382" width="10" height="16" fill="#6a4020"/>
        <path d="M111 382 Q113 372 110 362 Q108 352 112 344"
          stroke="#c8cdd0" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.4"
          style={{animation:"smokeDrift 3.2s ease-in-out infinite"}}/>
      </g>
      {/* Hut right */}
      <g>
        <rect x="1148" y="440" width="138" height="90" fill="url(#hutWall)"/>
        <rect x="1252" y="440" width="34"  height="90" fill="#b07040" opacity="0.50"/>
        <polygon points="1130,440 1217,383 1304,440" fill="url(#hutRoof)"/>
        {[0,1,2,3,4,5,6,7,8].map(i=>(
          <rect key={i} x={1142+i*17} y={406+i*4} width={15} height={5} rx={1} fill="#5a3010" opacity="0.60"/>
        ))}
        <rect x="1185" y="484" width="32" height="46" rx={2} fill="#5a3810"/>
        <rect x="1152" y="451" width="24" height="18" rx={2} fill="#b8e8f8" opacity="0.65"/>
        <rect x="1252" y="451" width="24" height="18" rx={2} fill="#b8e8f8" opacity="0.60"/>
        <rect x="1208" y="378" width="10" height="16" fill="#6a4020"/>
        <path d="M1213 378 Q1215 368 1212 358"
          stroke="#c8cdd0" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.35"
          style={{animation:"smokeDrift 3.8s ease-in-out infinite 0.5s"}}/>
      </g>

      {[290,306,322,800,816,832].map((x,i) => {
        const h = 88+(i%3)*18
        return (
          <g key={i} style={{animation:`swayBamboo ${2+i*0.3}s ease-in-out infinite ${i*0.2}s`,transformOrigin:`${x}px 640px`}}>
            <line x1={x} y1={640} x2={x+4} y2={640-h} stroke={i<3?"#5a9030":"#4a7c28"} strokeWidth="3.2" strokeLinecap="round"/>
            {[0,1,2].map(l=>(
              <g key={l}>
                <ellipse cx={x+7} cy={640-h+28+l*24} rx={13} ry={4.5} fill="#7cc040" opacity="0.85"
                  transform={`rotate(${-28+l*16} ${x+7} ${640-h+28+l*24})`}/>
                <ellipse cx={x-5} cy={640-h+40+l*24} rx={11} ry={4} fill="#90d048" opacity="0.72"
                  transform={`rotate(${22-l*13} ${x-5} ${640-h+40+l*24})`}/>
              </g>
            ))}
          </g>
        )
      })}

      {[[440,595],[530,608],[630,600],[470,614],[595,590]].map(([cx,cy],i)=>(
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={15-i} ry={5.5-i*0.2} fill="#3a8c30" opacity={0.8-i*0.04}/>
          <ellipse cx={cx+2} cy={cy-2} rx={7} ry={2.2} fill="#60b040" opacity="0.38"/>
          <line x1={cx} y1={cy-5.5+i*0.2} x2={cx} y2={cy} stroke="#2a6a20" strokeWidth="0.8" opacity="0.55"/>
          {i%2===0&&(
            <g>
              <ellipse cx={cx+2} cy={cy-9} rx={3.8} ry={5.5} fill="#f48faa" opacity="0.88"/>
              <ellipse cx={cx+2} cy={cy-9} rx={2.4} ry={4}   fill="#ffc4d0" opacity="0.55"/>
            </g>
          )}
        </g>
      ))}

      {Array.from({length:24}).map((_,i)=>(
        <g key={i} style={{animation:`swayGrass ${1.0+i*0.2}s ease-in-out infinite ${i*0.12}s`,transformOrigin:`${18+i*56}px 700px`}}>
          <line x1={18+i*56} y1={700} x2={23+i*56} y2={638-(i%4)*14} stroke="#2a6a25" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1={30+i*56} y1={700} x2={26+i*56} y2={648-(i%3)*10} stroke="#389030" strokeWidth="2.4" strokeLinecap="round"/>
          <line x1={40+i*56} y1={700} x2={44+i*56} y2={655-(i%2)*9}  stroke="#2e7828" strokeWidth="1.9" strokeLinecap="round"/>
        </g>
      ))}

      {[[180,148],[230,132],[260,160],[560,118],[600,103],[820,138],[858,122]].map(([x,y],i)=>(
        <g key={i} style={{animation:`floatBird ${2.8+i*0.45}s ease-in-out infinite ${i*0.35}s`,transformOrigin:`${x+8}px ${y}px`}}>
          <path d={`M${x},${y} Q${x+7},${y-6} ${x+14},${y}`}
            stroke="#2a4055" strokeWidth={1.1+i%2*0.3} fill="none" strokeLinecap="round"/>
        </g>
      ))}

      <g style={{animation:"waddleDuck 3.2s ease-in-out infinite",transformOrigin:"580px 570px"}}>
        <ellipse cx="580" cy="576" rx="30" ry="15" fill="white" opacity="0.97"/>
        <ellipse cx="600" cy="567" rx="15" ry="11" fill="white"/>
        <ellipse cx="610" cy="563" rx="8"  ry="7"  fill="#8d6e55"/>
        <ellipse cx="619" cy="562" rx="6.5" ry="2.8" fill="#f4a800"/>
        <circle  cx="616" cy="560" r="2.2" fill="#1a1a1a"/>
        <circle  cx="617" cy="559.5" r="0.8" fill="white" opacity="0.8"/>
        <path d="M578 572 Q568 564 575 558 Q582 564 578 572" fill="#ddd" opacity="0.72"/>
        <ellipse cx="580" cy="585" rx="24" ry="5.5" stroke="#90d8e8" strokeWidth="0.8" fill="none" opacity="0.28"/>
      </g>
      <g style={{animation:"waddleDuck 3.8s ease-in-out infinite 0.9s",transformOrigin:"545px 580px"}}>
        <ellipse cx="545" cy="583" rx="17" ry="9"   fill="#fff9c4"/>
        <ellipse cx="556" cy="577" rx="9"  ry="7"   fill="#fff8bb"/>
        <ellipse cx="563" cy="574" rx="5"  ry="4.5" fill="#a0825e"/>
        <ellipse cx="568" cy="573" rx="4"  ry="1.8" fill="#f4a800"/>
        <circle  cx="566" cy="572" r="1.5" fill="#1a1a1a"/>
      </g>
    </svg>
  )
})

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  /* ── All transforms hoisted — none created inside JSX ── */
  const panelOpacity = useTransform(scrollYProgress, [0.97, 1.0], [1, 0])

  /* Phase 1: doors open 0–30% */
  const doorLRaw = useTransform(scrollYProgress, [0, 0.30], [0, -55])
  const doorRRaw = useTransform(scrollYProgress, [0, 0.30], [0,  55])
  const doorL    = useTransform(doorLRaw, v => `${v}vw`)
  const doorR    = useTransform(doorRRaw, v => `${v}vw`)

  /* Phase 2: scene zoom 30–65% */
  const zoomRaw = useTransform(scrollYProgress, [0.30, 0.65], [1, 2.2])
  const zoom    = useSpring(zoomRaw, { stiffness: 60, damping: 22 })

  /* Phase 3: pond fills 65–95% */
  const pondRaw    = useTransform(scrollYProgress, [0.65, 0.95], [1, 3.2])
  const pondSpring = useSpring(pondRaw, { stiffness: 55, damping: 20 })

  /* Text */
  const textOpacity = useTransform(scrollYProgress, [0.04, 0.16, 0.30, 0.44], [0, 1, 1, 0])
  const textY       = useTransform(scrollYProgress, [0.04, 0.16], [30, 0])

  /* Light shaft */
  const shaftO = useTransform(scrollYProgress, [0.05, 0.20, 0.32], [0, 0.75, 0])

  /* Vignette */
  const vigO = useTransform(scrollYProgress, [0.30, 0.65], [0, 0.55])

  /* Welcome text — hoisted to avoid creating transform during render */
  const welcomeO = useTransform(scrollYProgress, [0, 0.12], [1, 0])

  return (
    <>
      <section ref={ref} className="hs-spacer" />

      <motion.div className="hs-panel" style={{ opacity: panelOpacity }}>

        <motion.div
          className="hs__scene"
          style={{ scale: zoom, transformOrigin: "50% 62%" }}
        >
          <Landscape/>
          <div className="hs__pond-wrap">
            <motion.div className="hs__pond" style={{ scale: pondSpring }}>
              <WaterCanvas/>
            </motion.div>
          </div>
        </motion.div>

        <motion.div className="hs__vignette" style={{ opacity: vigO }}/>

        <div className="hs__doors">
          <motion.div className="hs__door hs__door--left" style={{ x: doorL }}>
            <div className="door__grain"/>
            <div className="door__inset door__inset--top"/>
            <div className="door__inset door__inset--bot"/>
            <div className="door__hinge door__hinge--t"/>
            <div className="door__hinge door__hinge--b"/>
            <div className="door__handle door__handle--l"/>
            <div className="door__edge"/>
          </motion.div>
          <motion.div className="hs__door hs__door--right" style={{ x: doorR }}>
            <div className="door__grain"/>
            <div className="door__inset door__inset--top"/>
            <div className="door__inset door__inset--bot"/>
            <div className="door__hinge door__hinge--t"/>
            <div className="door__hinge door__hinge--b"/>
            <div className="door__handle door__handle--r"/>
            <div className="door__edge door__edge--right"/>
          </motion.div>
          <motion.div className="hs__shaft" style={{ opacity: shaftO }}/>
        </div>

        <motion.div className="hs__welcome" style={{ opacity: welcomeO }}>
          <motion.div
            className="hs__welcome-inner"
            initial={{ opacity: 0, y: 24, rotateX: -18 }}
            animate={{ opacity: 1, y: 0,  rotateX: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hs__welcome-sub">Welcome to</p>
            <h2 className="hs__welcome-title">
              <span className="hs__welcome-line1">PANTISS</span>
              <span className="hs__welcome-line2">Group of Non-Profits</span>
            </h2>
            <div className="hs__welcome-divider"/>
            <p className="hs__welcome-hint">
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ display: "inline-block" }}
              >↓</motion.span>
              &nbsp;Scroll to open
            </p>
          </motion.div>
        </motion.div>

        <motion.div className="hs__text" style={{ opacity: textOpacity, y: textY }}>
          <div className="hs__eyebrow">
            <span className="hs__rule"/><span>A Living Ecosystem</span><span className="hs__rule"/>
          </div>
          <h1 className="hs__title">
            <span className="hs__t1">Carp, Duck</span>
            <span className="hs__t2">&amp; Rice</span>
            <em className="hs__t3">Livelihood Park</em>
          </h1>
          <p className="hs__sub">Where water breathes, wings find refuge, and golden rice marks the season</p>
          <div className="hs__cue">
            <span>Scroll to enter</span>
            <div className="hs__cueline">
              <motion.div
                className="hs__cuedot"
                animate={{ y: [0, 22, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>

      </motion.div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@200;300;400&display=swap');

        @keyframes driftFar  { to { transform: translateX(-180px) } }
        @keyframes driftMid  { to { transform: translateX(-280px) } }
        @keyframes driftNear { to { transform: translateX(-380px) } }
        @keyframes swayRice   { 0%,100%{transform:rotate(-3.5deg)} 50%{transform:rotate(4deg)} }
        @keyframes swayGrass  { 0%,100%{transform:rotate(-5.5deg)} 50%{transform:rotate(6deg)} }
        @keyframes swayBamboo { 0%,100%{transform:rotate(-4deg)}   50%{transform:rotate(4.5deg)} }
        @keyframes smokeDrift {
          0%   { transform: translateX(0)   scaleX(1)   }
          50%  { transform: translateX(6px) scaleX(1.5) }
          100% { transform: translateX(-2px) scaleX(0.8) }
        }
        @keyframes floatBird  {
          0%,100% { transform: translateY(0)   rotate(-1deg) }
          50%     { transform: translateY(-7px) rotate(1deg)  }
        }
        @keyframes waddleDuck {
          0%,100% { transform: rotate(-2deg)  translateX(0)  }
          25%     { transform: rotate(2deg)   translateX(3px) }
          50%     { transform: rotate(-1.5deg) translateX(6px) }
          75%     { transform: rotate(2.5deg)  translateX(3px) }
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .hs-spacer {
          height: 280vh;
          position: relative;
          pointer-events: none;
        }

        .hs-panel {
          position: fixed;
          inset: 0;
          overflow: hidden;
          z-index: 1;
          background: #6ec8f0;
          pointer-events: none;
        }

        .hs__scene {
          position: absolute;
          inset: 0;
          will-change: transform;
        }

        .hs__pond-wrap {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 10vh;
          pointer-events: none;
        }

        .hs__pond {
          width: clamp(360px, 58vw, 840px);
          height: clamp(160px, 25vw, 350px);
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          will-change: transform;
          pointer-events: all;
          box-shadow: 0 10px 44px rgba(0,55,110,0.26), 0 2px 12px rgba(0,25,60,0.16);
          border: 1.5px solid rgba(150,215,255,0.28);
        }

        .hs__vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 75% 75% at 50% 55%,
            transparent 45%, rgba(10,30,55,0.6) 80%, rgba(5,15,30,0.78) 100%);
          pointer-events: none;
          z-index: 8;
        }

        .hs__doors {
          position: absolute;
          inset: 0;
          display: flex;
          z-index: 20;
          pointer-events: none;
        }

        .hs__door {
          width: 50%;
          height: 100%;
          position: relative;
          overflow: hidden;
          will-change: transform;
        }
        .hs__door--left  { transform-origin: left center; }
        .hs__door--right { transform-origin: right center; }

        .door__grain {
          position: absolute;
          inset: 0;
          background-color: #1e1008;
          background-image:
            repeating-linear-gradient(91.5deg, transparent 0, rgba(180,120,50,0.04) 1px, transparent 2px, transparent 22px),
            repeating-linear-gradient(88.5deg, transparent 0, rgba(0,0,0,0.06) 1px, transparent 2px, transparent 48px),
            linear-gradient(180deg, #2e1a08 0%, #1a0e04 40%, #221208 100%);
        }

        .door__inset {
          position: absolute;
          left: 10%; right: 10%;
          border: 1px solid rgba(180,130,60,0.14);
          border-radius: 3px;
          background: linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.1) 100%);
          box-shadow: inset 0 3px 10px rgba(0,0,0,0.45), 0 1px 0 rgba(200,160,80,0.08);
        }
        .door__inset--top { top: 8%;    height: 38%; }
        .door__inset--bot { bottom: 6%; height: 44%; }

        .door__hinge {
          position: absolute;
          width: 20px; height: 55px;
          background: linear-gradient(90deg, #7a6040, #c0a060, #8a7040);
          border-radius: 3px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.6), inset 1px 0 2px rgba(255,255,255,0.14);
        }
        .hs__door--left  .door__hinge { right: 0; }
        .hs__door--right .door__hinge { left: 0; }
        .door__hinge--t { top: 16%; }
        .door__hinge--b { bottom: 16%; }

        .door__handle {
          position: absolute;
          top: 50%;
          width: 16px; height: 70px;
          background: linear-gradient(180deg, #d0b060, #f0d880, #c09040);
          border-radius: 8px;
          transform: translateY(-50%);
          box-shadow: 2px 3px 10px rgba(0,0,0,0.65), inset -1px -1px 4px rgba(0,0,0,0.35), inset 1px 1px 3px rgba(255,255,200,0.25);
        }
        .door__handle--l { right: 20px; }
        .door__handle--r { left: 20px; }

        /* Edge shadow — shared base, direction overridden */
        .door__edge {
          position: absolute;
          top: 0; right: 0;
          width: 70px; height: 100%;
          background: linear-gradient(to left, rgba(0,0,0,0.62), transparent);
        }
        .door__edge--right {
          right: auto; left: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.62), transparent);
        }

        /* Door seam — shared via attribute selector */
        .hs__door--left::before,
        .hs__door--right::before {
          content: "";
          position: absolute;
          top: 0;
          width: 2px; height: 100%;
          background: linear-gradient(180deg,
            rgba(255,220,140,0) 0%, rgba(255,220,140,0.25) 30%,
            rgba(255,220,140,0.18) 70%, rgba(255,220,140,0) 100%);
        }
        .hs__door--left::before  { right: 0; }
        .hs__door--right::before { left: 0; }

        .hs__shaft {
          position: absolute;
          top: -5%; left: 50%;
          transform: translateX(-50%);
          width: 130px; height: 115%;
          background: linear-gradient(180deg,
            rgba(255,245,190,0) 0%, rgba(255,245,190,0.38) 30%,
            rgba(255,245,190,0.58) 50%, rgba(255,245,190,0.38) 70%,
            rgba(255,245,190,0) 100%);
          filter: blur(24px);
        }

        /* ── Text layers ── */
        .hs__text {
          position: absolute;
          bottom: 6vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: white;
          z-index: 30;
          pointer-events: none;
          text-align: center;
          text-shadow: 0 2px 24px rgba(0,30,80,0.55);
        }

        .hs__eyebrow {
          display: flex;
          align-items: center;
          gap: 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 0.44em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          margin-bottom: 18px;
        }
        .hs__rule {
          display: block;
          width: 38px; height: 0.5px;
          background: rgba(255,255,255,0.38);
        }

        .hs__title {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: 'Playfair Display', serif;
          font-weight: 300;
          margin-bottom: 18px;
          line-height: 1;
        }
        .hs__t1 { font-size: clamp(2.5rem, 5.5vw, 5rem); letter-spacing: 0.01em; }
        .hs__t2 {
          font-size: clamp(3.8rem, 9vw, 8.5rem);
          letter-spacing: -0.03em;
          line-height: 0.88;
          background: linear-gradient(160deg, #fff090 0%, #f5d050 45%, #d8a010 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 2px 14px rgba(210,160,0,0.45));
        }
        .hs__t3 {
          font-size: clamp(1.5rem, 3.6vw, 3rem);
          font-style: italic;
          font-weight: 300;
          color: rgba(255,255,255,0.58);
          letter-spacing: 0.07em;
          margin-top: 5px;
        }
        .hs__sub {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(11px, 1.3vw, 14px);
          font-weight: 200;
          letter-spacing: 0.15em;
          color: rgba(255,255,255,0.45);
          max-width: 440px;
          line-height: 1.8;
          margin-bottom: 34px;
        }
        .hs__cue {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 8px;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.36);
        }
        .hs__cueline {
          width: 1px; height: 46px;
          background: rgba(255,255,255,0.18);
          position: relative; overflow: hidden;
        }
        .hs__cuedot {
          position: absolute;
          top: 0; left: -2.5px;
          width: 6px; height: 6px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffe080, #f5c030);
          box-shadow: 0 0 8px rgba(245,192,48,0.7);
        }

        /* ── Welcome card ── */
        .hs__welcome {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 25;
          pointer-events: none;
          perspective: 900px;
        }
        .hs__welcome-inner {
          text-align: center;
          transform-style: preserve-3d;
          transform: rotateX(4deg) rotateY(-1deg);
          padding: 44px 60px 38px;
          background: linear-gradient(160deg, rgba(10,5,2,0.78) 0%, rgba(30,14,4,0.72) 100%);
          border: 1px solid rgba(210,170,80,0.22);
          border-radius: 6px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.38),
                      inset 0 1px 0 rgba(255,220,120,0.12);
          backdrop-filter: blur(2px);
        }
        .hs__welcome-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: rgba(210,180,100,0.75);
          margin-bottom: 10px;
        }
        .hs__welcome-title {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .hs__welcome-line1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 7vw, 6.5rem);
          font-weight: 400;
          letter-spacing: 0.18em;
          line-height: 1;
          color: #f5d878;
          text-shadow:
            0 1px 0 #c8a830, 0 2px 0 #b8940a, 0 3px 0 #a07c00,
            0 4px 0 #8a6800, 0 5px 0 #745400,
            0 6px 2px rgba(0,0,0,0.4), 0 8px 6px rgba(0,0,0,0.3),
            0 14px 20px rgba(0,0,0,0.25);
        }
        .hs__welcome-line2 {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(0.85rem, 1.8vw, 1.35rem);
          font-weight: 200;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(255,240,190,0.65);
          text-shadow: 0 1px 0 rgba(180,140,0,0.5), 0 2px 4px rgba(0,0,0,0.4),
                       0 5px 12px rgba(0,0,0,0.28);
        }
        .hs__welcome-divider {
          width: 48px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(210,170,80,0.55), transparent);
          margin: 18px auto 14px;
        }
        .hs__welcome-hint {
          font-family: 'DM Sans', sans-serif;
          font-size: 9px;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.28);
        }

        @media (max-width: 768px) {
          .hs__pond { max-width: 90vw; height: 200px; }
          .hs__welcome-inner { padding: 28px 32px 24px; }
          .hs__welcome-line1 { font-size: clamp(2.2rem, 10vw, 3.5rem); }
        }
      `}</style>
    </>
  )
}