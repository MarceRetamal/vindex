'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { navigationAreas, navigationContenido, navigationMasAreas, type EnlaceMenu } from '@/data/navigation'
import { siteConfig } from '@/data/site'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { cn } from '@/lib/utils'

type MobileMenuProps = {
  isOpen: boolean
  pathname: string
  /** `devolverFoco`: vuelve el foco al botón del menú (al cerrar con Escape). */
  onClose: (opciones?: { devolverFoco?: boolean }) => void
}

export function MobileMenu({ isOpen, pathname, onClose }: MobileMenuProps) {
  const navRef = useRef<HTMLElement>(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Al abrir: foco en el primer enlace y Escape para cerrar. Depende solo de
  // `isOpen`, para que un re-render del encabezado no mueva el foco.
  useEffect(() => {
    if (!isOpen) return
    navRef.current?.querySelector<HTMLElement>('a')?.focus()
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current({ devolverFoco: true })
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [isOpen])

  const enlace = (item: EnlaceMenu, i: number, tamano: 'grande' | 'compacto') => {
    const isActive = pathname === item.href
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => onClose()}
        style={{ transitionDelay: isOpen ? `${120 + i * 45}ms` : '0ms' }}
        className={cn(
          'glass flex items-center justify-between rounded-[20px] px-5 font-semibold transition-all duration-700 [transition-timing-function:var(--ease-liquid)]',
          tamano === 'grande' ? 'min-h-[56px] text-lg' : 'min-h-[48px] text-base',
          isOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          isActive ? 'glass-strong text-white' : 'text-[var(--text-secondary)]'
        )}
      >
        {item.label}
        <span aria-hidden className="text-[var(--vindex-silver-deep)]">›</span>
      </Link>
    )
  }

  return (
    <div
      id="menu-movil"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      // Cerrado, el menú queda inerte: invisible para el teclado y los lectores de pantalla.
      inert={!isOpen}
      className={cn(
        'fixed inset-0 z-40 bg-[var(--bg-deep)]/70 backdrop-blur-2xl transition-all duration-700 [transition-timing-function:var(--ease-liquid)] lg:hidden',
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      )}
    >
      <div className="mx-auto flex h-full max-w-[1200px] flex-col overflow-y-auto px-5 pb-10 pt-[96px]">
        <nav ref={navRef} className="flex flex-col gap-2" aria-label="Móvil">
          {navigationAreas.map((item, i) => enlace(item, i, 'grande'))}

          <p className="mt-3 px-2 text-[12px] font-bold uppercase tracking-[0.25em] text-[var(--text-muted)]">Más áreas</p>
          {navigationMasAreas.map((item, i) => enlace(item, navigationAreas.length + i, 'compacto'))}

          <div className="mt-3 grid grid-cols-2 gap-2">
            {navigationContenido.map((item, i) =>
              enlace(item, navigationAreas.length + navigationMasAreas.length + i, 'compacto')
            )}
          </div>
        </nav>

        <div className="mt-8" onClick={() => onClose()}>
          <Button href={siteConfig.cta.href}>{siteConfig.cta.label}</Button>
        </div>

        <SocialLinks className="mt-auto justify-center pb-5" />

        <p className="text-center text-[12px] font-bold uppercase tracking-[0.35em] text-[var(--text-muted)]">
          VINDEX LEGAL · La Plata
        </p>
      </div>
    </div>
  )
}
