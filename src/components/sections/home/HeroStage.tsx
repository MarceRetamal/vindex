'use client'

import { useEffect, useRef } from 'react'

/**
 * Isotipo oficial de VINDEX integrado en una pieza de vidrio arquitectónica.
 * La marca conserva su archivo original; el marco, la luz y el parallax aportan profundidad.
 */
export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    let raf = 0
    let active = false
    let visible = true
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0

    const apply = () => {
      el.style.setProperty('--rx', `${(-cy * 3.5).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(cx * 4.5).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(cx * 18).toFixed(1)}px`)
      el.style.setProperty('--gy', `${(cy * 14).toFixed(1)}px`)
    }

    const tick = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      if (Math.abs(tx - cx) < 0.0005 && Math.abs(ty - cy) < 0.0005) {
        cx = tx
        cy = ty
        apply()
        active = false
        return
      }
      apply()
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (active || !visible) return
      active = true
      raf = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
      ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
      start()
    }

    const onLeave = () => {
      tx = 0
      ty = 0
      start()
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else {
        cancelAnimationFrame(raf)
        active = false
      }
    })
    observer.observe(el)

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={stageRef}
      className="relative mx-auto aspect-square w-full max-w-[390px] [perspective:1200px] sm:max-w-[430px] lg:max-w-[500px]"
      style={{
        ['--rx' as string]: '0deg',
        ['--ry' as string]: '0deg',
        ['--gx' as string]: '0px',
        ['--gy' as string]: '0px',
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-[10%] rounded-[42px]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(199,204,211,0.14), rgba(139,146,156,0.035) 48%, transparent 72%)',
          transform: 'translate3d(calc(var(--gx) * -0.7), calc(var(--gy) * -0.7), 0)',
        }}
      />

      <div
        className="absolute inset-[7%] overflow-hidden rounded-[34px] border border-white/[0.12] bg-[#10141a]/35 shadow-[0_35px_90px_-48px_rgba(0,0,0,0.95)] [transform-style:preserve-3d] sm:rounded-[42px]"
        style={{ transform: 'rotateX(var(--rx)) rotateY(var(--ry))' }}
      >
        <div className="glass glass-strong absolute inset-0 rounded-[inherit]" />
        <div className="pointer-events-none absolute inset-[12px] rounded-[26px] border border-white/[0.07] sm:inset-4 sm:rounded-[32px]" />
        <div
          className="pointer-events-none absolute -right-[18%] -top-[18%] h-[70%] w-[70%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(213,217,223,0.12), rgba(139,146,156,0.025) 48%, transparent 72%)',
          }}
        />
        <div className="pointer-events-none absolute left-[12%] top-[12%] h-20 w-px bg-gradient-to-b from-white/45 to-transparent" />
        <div className="pointer-events-none absolute bottom-[14%] right-[12%] h-px w-[28%] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        <div className="absolute inset-0 grid place-items-center" style={{ transform: 'translateZ(50px)' }}>
          <div
            className="emb-fill relative aspect-square w-[66%]"
            style={{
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
            <span
              className="pointer-events-none absolute inset-y-0 w-1/5 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              style={{ animation: 'sheen 8s var(--ease-liquid) 2s infinite' }}
            />
          </div>
        </div>

        <div className="absolute bottom-[9%] left-[10%] right-[10%] flex items-end justify-between border-t border-white/[0.12] pt-4 sm:bottom-[10%]">
          <span className="text-[10px] font-bold tracking-[0.28em] text-white/75 sm:text-[11px]">VINDEX LEGAL</span>
          <span className="text-[9px] font-medium tracking-[0.2em] text-white/40 sm:text-[10px]">LA PLATA · BUENOS AIRES</span>
        </div>
      </div>
    </div>
  )
}
