'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { navigation } from '@/data/navigation'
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
      <div className="mx-auto flex h-full max-w-[1200px] flex-col px-5 pb-10 pt-5">
        <div className="mb-6 flex h-11 shrink-0 items-center justify-between">
          <span className="text-sm font-extrabold uppercase tracking-[0.3em] text-white">
            VINDEX <span className="text-[0.55em] font-semibold tracking-[0.2em] text-[var(--vindex-silver)]">LEGAL</span>
          </span>
          <button
            type="button"
            onClick={() => onClose({ devolverFoco: true })}
            aria-label="Cerrar menú"
            className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>

        <nav ref={navRef} className="flex flex-col gap-2" aria-label="Móvil">
          {navigation.map((item, i) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onClose()}
                style={{ transitionDelay: isOpen ? `${120 + i * 55}ms` : '0ms' }}
                className={cn(
                  'glass flex min-h-[56px] items-center justify-between rounded-[20px] px-5 text-lg font-semibold transition-all duration-700 [transition-timing-function:var(--ease-liquid)]',
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
                  isActive ? 'glass-strong text-white' : 'text-[var(--text-secondary)]'
                )}
              >
                {item.label}
                <span aria-hidden className="text-[var(--vindex-silver-deep)]">›</span>
              </Link>
            )
          })}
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
