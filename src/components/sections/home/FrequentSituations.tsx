import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'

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
    description: 'Lo primero que conviene hacer y qué no firmar.',
  },
  {
    href: '/tips/choque-con-lesiones-primeras-48-horas',
    title: 'Tuve un choque con lesiones',
    description: 'Qué guardar y qué hacer durante las primeras 48 horas.',
  },
  {
    href: '/tips/accidente-de-trabajo-art-que-hacer-primero',
    title: 'Me accidenté trabajando',
    description: 'Los pasos con la ART y la documentación que conviene reunir.',
  },
  {
    href: '/tips/obra-social-o-prepaga-niega-tratamiento-amparo',
    title: 'Mi obra social, prepaga o IOMA me niega un tratamiento',
    description: 'Cómo reclamar y cuándo puede corresponder un amparo.',
  },
]

export function FrequentSituations() {
  return (
    <Section variant="surface" id="situaciones">
      <div className="space-y-8 md:space-y-10">
        <FadeIn>
          <div className="max-w-3xl space-y-3 md:space-y-4">
            <Eyebrow>Situaciones frecuentes</Eyebrow>
            <h2 className="vindex-section-title">Si te pasó algo de esto, empezá por acá.</h2>
            <p className="max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base">
              Orientación inicial para reconocer el problema y entender cuál puede ser el próximo paso.
            </p>
          </div>
        </FadeIn>

        <StaggerFadeIn stagger={0.07}>
          <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {situations.map((s) => (
              <Link
                data-glass
                key={s.href}
                href={s.href}
                className="glass glass-lift group flex min-h-[220px] flex-col rounded-[24px] p-6 transition-colors hover:border-[var(--border-accent)] md:min-h-[238px] md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--silver-deep)]">
                    VINDEX · ORIENTACIÓN
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-[var(--silver)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
                <h3 className="mt-7 text-xl font-bold leading-tight text-white md:text-[1.35rem]">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-6 text-[var(--text-secondary)] md:text-[15px]">{s.description}</p>
                <span className="mt-auto pt-5 text-[13px] font-semibold text-[var(--silver)]">Leer orientación</span>
              </Link>
            ))}
          </div>
        </StaggerFadeIn>
      </div>
    </Section>
  )
}
