import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AREAS, OTROS_SERVICIOS } from '@/data/areas'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

const FILAS = [
  ...AREAS.map((a) => ({ href: `/${a.slug}`, titulo: a.cardTitle, texto: a.cardText })),
  ...OTROS_SERVICIOS.map((s) => ({ href: s.href, titulo: s.titulo, texto: s.texto })),
]

// Las siete áreas como índice editorial a todo el ancho: número, área, descripción.
export function AreasPreview() {
  return (
    <Section id="areas">
      <FadeIn>
        <SectionHeading
          index="02"
          label="Áreas de intervención"
          title="Siete áreas. Un mismo método de trabajo."
          action={
            <Button href="/areas" variant="secondary">
              Ver todas las áreas
            </Button>
          }
        />
      </FadeIn>

      <StaggerFadeIn delay={0.06}>
        <ul className="mt-12 border-b border-[var(--line)] md:mt-16">
          {FILAS.map((f, i) => (
            <li key={f.href} className="border-t border-[var(--line)]">
              <Link
                href={f.href}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-2 py-7 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-x-10 md:py-9"
              >
                <span className="t-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em] text-white transition-colors md:text-[2rem]">
                  {f.titulo}
                </span>
                <span className="t-body col-start-2 transition-colors group-hover:text-[var(--text-primary)] md:col-start-auto">
                  {f.texto}
                </span>
                <span
                  aria-hidden
                  className="col-start-3 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-[var(--border-strong)] text-[var(--silver)] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[var(--silver)] group-hover:bg-white group-hover:text-[var(--ink)] md:col-start-4 md:row-span-1"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </StaggerFadeIn>
    </Section>
  )
}
