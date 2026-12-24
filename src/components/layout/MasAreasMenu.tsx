'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { navigationMasAreas } from '@/data/navigation'
import { cn } from '@/lib/utils'

// "Más áreas" del menú de escritorio: agrupa salud y discapacidad, penal y
// sucesiones para no saturar la barra. Es un menú desplegable simple (botón +
// lista de enlaces), accesible con teclado: Enter o Espacio lo abren, Tab recorre
// los enlaces y Escape lo cierra devolviendo el foco al botón.
export function MasAreasMenu({ pathname, claseLink }: { pathname: string; claseLink: (activo: boolean) => string }) {
  const [abierto, setAbierto] = useState(false)
  const [rutaAnterior, setRutaAnterior] = useState(pathname)
  const contenedorRef = useRef<HTMLDivElement>(null)
  const botonRef = useRef<HTMLButtonElement>(null)
  const idLista = useId()

  // Al navegar, el menú se cierra.
  if (pathname !== rutaAnterior) {
    setRutaAnterior(pathname)
    setAbierto(false)
  }

  useEffect(() => {
    if (!abierto) return
    const alClicAfuera = (e: PointerEvent) => {
      if (!contenedorRef.current?.contains(e.target as Node)) setAbierto(false)
    }
    document.addEventListener('pointerdown', alClicAfuera)
    return () => document.removeEventListener('pointerdown', alClicAfuera)
  }, [abierto])

  const hayActivo = navigationMasAreas.some((i) => pathname === i.href || pathname.startsWith(i.href + '/'))

  return (
    <div
      ref={contenedorRef}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && abierto) {
          setAbierto(false)
          botonRef.current?.focus()
        }
      }}
      onBlur={(e) => {
        // Si el foco sale del grupo (Tab hacia otro lado), se cierra.
        if (abierto && !e.currentTarget.contains(e.relatedTarget as Node | null)) setAbierto(false)
      }}
    >
      <button
        ref={botonRef}
        type="button"
        aria-expanded={abierto}
        aria-controls={idLista}
        onClick={() => setAbierto((v) => !v)}
        className={cn(claseLink(hayActivo), 'inline-flex items-center gap-1.5')}
      >
        Más áreas
        <ChevronDown aria-hidden className={cn('h-3.5 w-3.5 transition-transform duration-300', abierto && 'rotate-180')} />
      </button>

      <ul
        id={idLista}
        hidden={!abierto}
        className="absolute left-0 top-full z-50 mt-3 min-w-[240px] rounded-[22px] border border-white/15 bg-[var(--bg-elevated)] p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
      >
        {navigationMasAreas.map((item) => {
          const activo = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={activo ? 'page' : undefined}
                className={cn(
                  'block whitespace-nowrap rounded-[14px] px-4 py-2.5 text-[14px] font-medium transition-colors duration-300',
                  activo ? 'bg-white/[0.12] text-white' : 'text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-white'
                )}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
