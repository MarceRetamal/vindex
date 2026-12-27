import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'

type Row = { title: string; description: string }

type RowListProps = {
  items: Row[]
  /** Numera las filas ("Paso 1"…). Solo para secuencias reales; si el orden no importa, sin número. */
  pasos?: boolean
  as?: 'h2' | 'h3'
}

// Índice editorial: filas con filete dentro de un solo panel de vidrio. Reemplaza las grillas de tarjetas iguales.
// Las dos columnas dependen del ancho del panel (container query), no de la pantalla: en una columna angosta se apila.
export function RowList({ items, pasos = false, as: Heading = 'h3' }: RowListProps) {
  const Lista = pasos ? 'ol' : 'ul'
  return (
    <div data-glass className="glass @container rounded-[24px] px-5 md:rounded-[32px] md:px-10">
      <StaggerFadeIn stagger={0.08}>
        <Lista className="divide-y divide-[var(--border-subtle)]">
          {items.map((it, i) => (
            <li
              key={it.title}
              className="grid gap-2 py-6 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] @2xl:gap-10 md:py-8"
            >
              <div className="flex items-baseline gap-4">
                {pasos ? (
                  <span className="shrink-0 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Paso {i + 1}
                  </span>
                ) : null}
                <Heading className="text-xl leading-tight text-white md:text-2xl">{it.title}</Heading>
              </div>
              <p className="text-[15px] leading-7 text-[var(--text-secondary)] md:text-base">{it.description}</p>
            </li>
          ))}
        </Lista>
      </StaggerFadeIn>
    </div>
  )
}
