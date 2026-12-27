import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

const situations = [
  {
    href: '/tips/no-me-pasan-la-cuota-alimentaria',
    title: 'No me pasan la cuota alimentaria',
    description: 'Qué hacer cuando hay deuda o todavía no hay cuota fijada.',
  },
  {
    href: '/blog/no-me-dejan-ver-a-mis-hijos-impedimento-contacto',
    title: 'No me dejan ver a mis hijos',
    description: 'Las vías legales cuando cortan el contacto.',
  },
  {
    href: '/tips/me-despidieron-que-hacer-primero',
    title: 'Me despidieron',
    description: 'Lo primero que conviene hacer, y qué no firmar.',
  },
  {
    href: '/tips/choque-con-lesiones-primeras-48-horas',
    title: 'Tuve un choque con lesiones',
    description: 'Qué guardar y qué hacer en las primeras 48 horas.',
  },
  {
    href: '/tips/accidente-de-trabajo-art-que-hacer-primero',
    title: 'Me accidenté trabajando',
    description: 'Pasos con la ART y documentación que conviene reunir.',
  },
  {
    href: '/tips/obra-social-o-prepaga-niega-tratamiento-amparo',
    title: 'Mi obra social, prepaga o IOMA me niega un tratamiento',
    description: 'Cómo reclamar y cuándo conviene un amparo.',
  },
]

// Índice editorial: filas numeradas con filete, sin tarjetas. El vidrio queda para lo que se toca (botones, evaluador).
export function FrequentSituations() {
  return (
    <Section id="situaciones">
      <FadeIn>
        <SectionHeading index="01" label="Por dónde empezar" title="Situaciones frecuentes, con un primer paso claro." />
      </FadeIn>

      <StaggerFadeIn stagger={0.06}>
        <ul className="mt-12 grid border-b border-[var(--line)] md:mt-16 md:grid-cols-2 md:gap-x-16">
          {situations.map((s, i) => (
            <li key={s.href} className="border-t border-[var(--line)]">
              <Link href={s.href} className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 py-7 md:py-8">
                <span className="t-index pt-1.5">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="t-h3 block text-white">{s.title}</span>
                  <span className="t-body mt-2 block">{s.description}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="mt-1 h-5 w-5 text-[var(--silver-deep)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                />
              </Link>
            </li>
          ))}
        </ul>
      </StaggerFadeIn>
    </Section>
  )
}
