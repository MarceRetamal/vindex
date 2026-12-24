import Link from 'next/link'
import { AREAS } from '@/data/areas'
import { FadeIn } from '@/components/motion/FadeIn'
import { Overline } from '@/components/ui/Overline'

// Las siete páginas de servicio. Penal y sucesiones tienen su propia ruta
// (no salen de AREAS), por eso se agregan a mano.
const SERVICIOS = [
  ...AREAS.map((a) => ({ href: `/${a.slug}`, nombre: a.nombre })),
  { href: '/penal-urgente', nombre: 'Defensa penal' },
  { href: '/sucesiones', nombre: 'Sucesiones' },
]

/** Enlaces a las demás páginas de servicio. `actual` es la ruta de la página donde se muestra. */
export function OtrasAreas({ actual }: { actual: string }) {
  return (
    <FadeIn>
      <nav className="mt-16" aria-label="Otras áreas">
        <Overline>Otras áreas</Overline>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {SERVICIOS.filter((s) => s.href !== actual).map((s) => (
            <Link key={s.href} href={s.href} data-glass className="glass glass-chip">
              {s.nombre}
            </Link>
          ))}
        </div>
      </nav>
    </FadeIn>
  )
}
