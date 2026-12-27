import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  /** Número de la sección en la página ("01"). Ordena la lectura y da ritmo editorial. */
  index?: string
  label: string
  title: ReactNode
  lead?: ReactNode
  /** Acción a la derecha del título en escritorio (ej.: "Ver todas las áreas"). */
  action?: ReactNode
  as?: 'h1' | 'h2'
  className?: string
}

/** Encabezado de sección: rótulo con filete, titular y bajada. Un solo patrón para toda la home. */
export function SectionHeading({ index, label, title, lead, action, as: Tag = 'h2', className }: SectionHeadingProps) {
  return (
    <div className={cn('grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12', className)}>
      <div className="max-w-3xl">
        <p className="t-label">
          {index ? <span className="t-index tracking-[0.18em]">{index}</span> : null}
          {label}
        </p>
        <Tag className={cn('mt-6', Tag === 'h1' ? 't-h1' : 't-h2')}>{title}</Tag>
        {lead ? <p className="t-lead mt-6 max-w-2xl">{lead}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  )
}
