'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { navigationAreas, navigationContenido, type EnlaceMenu } from '@/data/navigation'
import { siteConfig } from '@/data/site'
import { Button } from '@/components/ui/Button'
import { MasAreasMenu } from '@/components/layout/MasAreasMenu'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { cn } from '@/lib/utils'

const claseLink = (activo: boolean) =>
  cn(
    'relative whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300',
    activo
      ? 'bg-white/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
      : 'text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-white'
  )

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lastPathname, setLastPathname] = useState(pathname)
  const botonMenuRef = useRef<HTMLButtonElement>(null)

  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setIsOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Con el menú abierto, el resto de la página queda inerte: no se puede
  // enfocar ni leer, así el foco no se escapa detrás del menú.
  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isOpen)
    const fondo = document.querySelectorAll<HTMLElement>('[data-fondo]')
    fondo.forEach((el) => (el.inert = isOpen))
    return () => {
      document.body.classList.remove('overflow-hidden')
      fondo.forEach((el) => (el.inert = false))
    }
  }, [isOpen])

  const enlace = (item: EnlaceMenu) => {
    const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
    return (
      <Link key={item.href} href={item.href} aria-current={isActive ? 'page' : undefined} className={claseLink(isActive)}>
        {item.label}
      </Link>
    )
  }

  function cerrarMenu({ devolverFoco = false } = {}) {
    setIsOpen(false)
    if (devolverFoco) botonMenuRef.current?.focus()
  }

  return (
    <>
      <header className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <div
          data-glass
          className={cn(
            'glass mx-auto flex h-[62px] max-w-[1200px] items-center rounded-full px-3 pl-5 md:h-[66px] md:pl-7',
            'transition-[max-width,background] duration-700 [transition-timing-function:var(--ease-liquid)]',
            scrolled ? 'md:max-w-[1040px] glass-strong' : ''
          )}
        >
          <Link href="/" className="group relative z-50 shrink-0 py-2" aria-label="VINDEX LEGAL, inicio">
            <span className="font-heading text-sm font-extrabold uppercase tracking-[0.35em] text-white transition-colors group-hover:text-[var(--accent-bright)] sm:text-base md:text-lg">
              VINDEX
              {/* El espacio (en lugar de más margen) hace que el texto visible sea "VINDEX LEGAL", igual que el aria-label. */}
              <span className="ml-0.5 align-middle text-[0.55em] font-semibold tracking-[0.25em] text-[var(--vindex-silver)]">
                {' '}LEGAL
              </span>
            </span>
          </Link>

          <nav className="ml-10 hidden items-center gap-1 lg:flex" aria-label="Principal">
            {navigationAreas.map(enlace)}
            <MasAreasMenu pathname={pathname} claseLink={claseLink} />
            {navigationContenido.map(enlace)}
          </nav>

          <div className="ml-auto hidden lg:block">
            <Button href={siteConfig.cta.href} size="sm">
              {siteConfig.cta.label}
            </Button>
          </div>

          <button
            ref={botonMenuRef}
            type="button"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            aria-controls="menu-movil"
            onClick={() => setIsOpen((p) => !p)}
            className="glass relative z-50 ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full lg:hidden"
          >
            <span className={`absolute h-[2px] w-5 rounded bg-white transition-all duration-500 ${isOpen ? 'rotate-45' : '-translate-y-[5px]'}`} />
            <span className={`absolute h-[2px] w-5 rounded bg-white transition-all duration-500 ${isOpen ? '-rotate-45' : 'translate-y-[5px]'}`} />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isOpen} pathname={pathname} onClose={cerrarMenu} />
    </>
  )
}
