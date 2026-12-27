'use client'

import { useEffect, useRef } from 'react'



const TICKS = Array.from({ length: 96 }, (_, i) => i)

/**
 * Sello VINDEX: el isotipo oficial dentro de un disco de vidrio con anillos grabados
 * que giran lento y un haz de luz que recorre el anillo exterior.
 * Cada capa tiene distinta profundidad para el parallax con el puntero.
 */
export function HeroStage() {
  const tiltRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = tiltRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return
    // El cálculo corre solo mientras el sello está en pantalla y el puntero
    // se movió hace poco: cuando la inclinación alcanza su destino, el ciclo
    // se detiene y no consume CPU hasta el próximo movimiento.
    let raf = 0
    let activo = false
    let visible = true
    let tx = 0, ty = 0, cx = 0, cy = 0
    const aplicar = () => {
      el.style.setProperty('--rx', `${(-cy * 8).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(cx * 10).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(cx * 34).toFixed(1)}px`)
      el.style.setProperty('--gy', `${(cy * 26).toFixed(1)}px`)
    }
    const tick = () => {
      cx += (tx - cx) * 0.07
      cy += (ty - cy) * 0.07
      if (Math.abs(tx - cx) < 0.0005 && Math.abs(ty - cy) < 0.0005) {
        cx = tx
        cy = ty
        aplicar()
        activo = false
        return
      }
      aplicar()
      raf = requestAnimationFrame(tick)
    }
    const arrancar = () => {
      if (activo || !visible) return
      activo = true
      raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
      arrancar()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible) {
        arrancar()
      } else {
        cancelAnimationFrame(raf)
        activo = false
      }
    })
    io.observe(el)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  return (
    <div
      ref={tiltRef}
      className="relative mx-auto aspect-square w-full max-w-[480px] [perspective:1400px] md:max-w-[560px]"
      style={{ ['--rx' as string]: '0deg', ['--ry' as string]: '0deg', ['--gx' as string]: '0px', ['--gy' as string]: '0px' }}
      aria-hidden="true"
    >
      {/* Luz plateada detrás del disco */}
      <div
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle at 45% 40%, rgba(213,217,223,0.42), rgba(139,146,156,0.16) 42%, transparent 70%)',
          transform: 'translate3d(calc(var(--gx) * -0.8), calc(var(--gy) * -0.8), 0)',
        }}
      />

      <div
        className="anim-glass-in absolute inset-0 [transform-style:preserve-3d]"
        style={{ ['--d' as string]: '0.4s', transform: 'rotateX(var(--rx)) rotateY(var(--ry))' }}
      >
        {/* Disco de vidrio */}
        <div className="glass glass-strong absolute inset-[7%] rounded-full" style={{ ['--glass-blur' as string]: '28px' }}>
          <span className="absolute inset-0 overflow-hidden rounded-full">
            <span
              className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              style={{ animation: 'sheen 7s var(--ease-liquid) 2.6s infinite' }}
            />
          </span>
        </div>

        {/* Anillos grabados */}
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ transform: 'translateZ(24px)' }}>
          <defs>
            <linearGradient id="ring-edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".7" />
              <stop offset=".5" stopColor="#C7CCD3" stopOpacity=".12" />
              <stop offset="1" stopColor="#C7CCD3" stopOpacity=".7" />
            </linearGradient>
            <filter id="beamGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2" /></filter>
          </defs>
          <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring-edge)" strokeWidth="1" pathLength={1} className="emb-draw" style={{ ['--d' as string]: '0.8s' }} />
          {/* Haz de luz que recorre el anillo exterior en bucle. */}
          <g className="emb-fill" style={{ ['--d' as string]: '2.4s' }}>
            <circle className="beam" cx="200" cy="200" r="190" pathLength={1} fill="none" stroke="#C7CCD3" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.05 0.95" filter="url(#beamGlow)" opacity=".85" />
            <circle className="beam" cx="200" cy="200" r="190" pathLength={1} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.03 0.97" />
          </g>
          <g className="emb-spin" style={{ ['--spin' as string]: '240s' }}>
            {TICKS.map((i) => (
              <line
                key={i}
                x1="200" y1="14" x2="200" y2={i % 8 === 0 ? 26 : 19}
                stroke={i % 8 === 0 ? '#C7CCD3' : '#fff'}
                strokeOpacity={i % 8 === 0 ? 0.9 : 0.28}
                strokeWidth={i % 8 === 0 ? 1.6 : 1}
                transform={`rotate(${(i * 360) / 96} 200 200)`}
              />
            ))}
          </g>
          <circle cx="200" cy="200" r="146" fill="none" stroke="#C7CCD3" strokeOpacity=".35" strokeWidth="1" strokeDasharray="2 7" />
        </svg>

        {/* El emblema: isotipo oficial tal cual (public/brand/isotipo-vindex.webp, exportado de
            logo_def_2.PNG sin redibujar). El archivo trae fondo negro opaco; la máscara
            isotipo-vindex-mascara.webp (el mismo archivo con alfa = luminancia) lo vuelve
            transparente. No se usa mix-blend-mode: dentro del contexto 3D no mezcla con el disco. */}
        <div className="absolute inset-0 grid place-items-center" style={{ transform: 'translateZ(70px)' }}>
          <div
            className="emb-fill relative aspect-square w-[64%]"
            style={{
              ['--d' as string]: '1.2s',
              maskImage: 'url(/brand/isotipo-vindex-mascara.webp)',
              maskSize: '100% 100%',
              WebkitMaskImage: 'url(/brand/isotipo-vindex-mascara.webp)',
              WebkitMaskSize: '100% 100%',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/isotipo-vindex.webp"
              alt=""
              width={800}
              height={800}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full"
            />
            {/* Reflejo que cruza la silueta (la misma máscara lo recorta). */}
            <span
              className="absolute inset-y-0 w-1/5 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              style={{ animation: 'sheen 6s var(--ease-liquid) 2.8s infinite' }}
            />
          </div>
        </div>

      </div>

      {/* Texto del anillo fuera de la entrada animada: es el elemento más grande en pantalla
          (LCP) y debe pintarse con el primer cuadro. Comparte la inclinación y la profundidad. */}
      <div
        className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]"
        style={{ transform: 'rotateX(var(--rx)) rotateY(var(--ry))' }}
      >
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" style={{ transform: 'translateZ(24px)' }}>
          <defs>
            <path id="ring-text" d="M200,200 m-166,0 a166,166 0 1,1 332,0 a166,166 0 1,1 -332,0" />
          </defs>
          <g className="emb-spin emb-spin-rev" style={{ ['--spin' as string]: '120s' }}>
            <text fill="#C7CCD3" fillOpacity=".75" fontSize="12" fontWeight="700" letterSpacing="5.14">
              <textPath href="#ring-text">
                VINDEX LEGAL · ESTRATEGIA JURÍDICA · LA PLATA · PROVINCIA DE BUENOS AIRES ·
              </textPath>
            </text>
          </g>
        </svg>
      </div>
    </div>
  )
}
