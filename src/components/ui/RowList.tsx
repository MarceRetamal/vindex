import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'

type Row = { title: string; description: string }

type RowListProps = {
  items: Row[]
  /** Numera las filas ("Paso 1"…). Solo para secuencias reales; si el orden no importa, sin número. */
  pasos?: boolean
  as?: 'h2' | 'h3'
}

// Índice editorial: filas con filete, sin panel (mismo patrón que la home). Reemplaza las grillas de tarjetas iguales.
// Las dos columnas dependen del ancho del contenedor (container query), no de la pantalla: en una columna angosta se apila.
export function RowList({ items, pasos = false, as: Heading = 'h3' }: RowListProps) {
  const Lista = pasos ? 'ol' : 'ul'
  return (
    <div className="@container border-y border-[var(--line)]">
      <StaggerFadeIn stagger={0.08}>
        <Lista className="divide-y divide-[var(--line)]">
          {items.map((it, i) => (
            <li
              key={it.title}
              className="grid gap-2 py-6 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] @2xl:gap-10 md:py-8"
            >
              <div className="flex items-baseline gap-4">
                {pasos ? (
                  <span className="t-index shrink-0">{String(i + 1).padStart(2, '0')}</span>
                ) : null}
                <Heading className="t-h3">{it.title}</Heading>
              </div>
              <p className="t-body">{it.description}</p>
            </li>
          ))}
        </Lista>
      </StaggerFadeIn>
    </div>
  )
}
