import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AREAS } from '@/data/areas'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'

// Índice editorial de las cinco áreas (filas en un solo panel de vidrio, no una grilla de tarjetas).
// Penal urgente y sucesiones siguen en /areas y en el pie.
export function AreasPreview() {
  return (
    <Section id="areas">
      <div className="space-y-6 md:space-y-8">
        <FadeIn>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-6">
            <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl md:text-5xl">
              Casos que resolvemos todos los días.
            </h2>

            <div>
              <Button href="/areas" variant="secondary">
                Ver todas las áreas
              </Button>
            </div>
          </div>
        </FadeIn>

        <div data-glass className="glass rounded-[28px] px-5 md:rounded-[36px] md:px-10">
          <StaggerFadeIn delay={0.08}>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/${a.slug}`}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] md:gap-x-10 md:py-8"
                  >
                    <h3 className="text-2xl leading-tight text-white transition-colors md:text-[2rem]">{a.cardTitle}</h3>
                    <p className="col-start-1 text-[15px] leading-7 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)] md:col-start-auto md:text-base">
                      {a.cardText}
                    </p>
                    <span
                      aria-hidden
                      className="col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-[var(--border-strong)] text-[var(--vindex-silver)] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[var(--accent)] group-hover:text-white md:col-start-3 md:row-span-1"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerFadeIn>
        </div>
      </div>
    </Section>
  )
}
