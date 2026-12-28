import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AREAS, OTROS_SERVICIOS } from '@/data/areas'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'

const FILAS = [
  ...AREAS.map((area) => ({ href: `/${area.slug}`, titulo: area.cardTitle, texto: area.cardText })),
  ...OTROS_SERVICIOS.map((servicio) => ({
    href: servicio.href,
    titulo: servicio.titulo,
    texto: servicio.texto,
  })),
]

export function AreasPreview() {
  return (
    <Section id="areas">
      <div className="space-y-8 md:space-y-10">
        <FadeIn>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="max-w-3xl space-y-3 md:space-y-4">
              <Eyebrow>Áreas de práctica</Eyebrow>
              <h2 className="vindex-section-title">Estrategia jurídica para cada tipo de conflicto.</h2>
              <p className="max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base">
                Intervenimos en asuntos de familia, trabajo, accidentes, salud y otras situaciones que requieren una
                respuesta jurídica concreta.
              </p>
            </div>
            <Button href="/areas" variant="secondary" className="shrink-0">
              Ver todas las áreas
            </Button>
          </div>
        </FadeIn>

        <div data-glass className="glass rounded-[28px] px-5 md:rounded-[34px] md:px-9">
          <StaggerFadeIn delay={0.05} stagger={0.045}>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {FILAS.map((fila) => (
                <li key={fila.href}>
                  <Link
                    href={fila.href}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 py-5 focus-visible:rounded-lg md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_auto] md:gap-x-10 md:py-6"
                  >
                    <h3 className="text-lg font-bold leading-tight text-white transition-colors group-hover:text-[var(--silver)] md:text-[1.35rem]">
                      {fila.titulo}
                    </h3>
                    <p className="col-start-1 text-[14px] leading-6 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)] md:col-start-auto md:text-[15px]">
                      {fila.texto}
                    </p>
                    <span
                      aria-hidden
                      className="col-start-2 row-span-2 row-start-1 grid h-10 w-10 place-items-center rounded-full border border-[var(--border-strong)] text-[var(--silver)] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[var(--silver)] group-hover:bg-white group-hover:text-[var(--ink)] md:col-start-3 md:row-span-1"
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
