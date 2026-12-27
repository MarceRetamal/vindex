import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Título de bloque dentro de una página ("Qué hacer primero", "Preguntas
 * frecuentes"). Es un h2 por defecto: respetá el orden h1 → h2 → h3 y usá
 * `as="h3"` solo si el bloque está dentro de otro que ya tiene su h2.
 */
export function SectionTitle({
  children,
  className,
  as: Tag = 'h2',
}: {
  children: ReactNode
  className?: string
  as?: 'h2' | 'h3'
}) {
  return (
    // Titular serif en caja normal (antes: rótulo chico en mayúsculas, que con la serif se leía como etiqueta).
    <Tag className={cn('text-2xl leading-tight text-[var(--text-pure)] md:text-3xl', className)}>
      {children}
    </Tag>
  )
}
