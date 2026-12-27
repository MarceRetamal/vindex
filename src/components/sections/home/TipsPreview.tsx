import Link from 'next/link'
import { obtenerTips, type Tip } from '@/lib/tips'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

// Tips que se muestran en la home, en este orden. Si un slug no existe se omite.
const DESTACADOS = [
  'obra-social-o-prepaga-niega-tratamiento-amparo',
  'sentencia-de-amparo-no-se-cumple',
  'no-me-pasan-la-cuota-alimentaria',
]

export function TipsPreview() {
  const todos = obtenerTips()
  const tips = DESTACADOS.map((slug) => todos.find((t) => t.slug === slug)).filter((t): t is Tip => Boolean(t))

  if (tips.length === 0) return null

  return (
    <Section id="tips">
      <FadeIn>
        <SectionHeading
          index="05"
          label="Tips jurídicos"
          title="Lo que conviene saber, en un minuto."
          action={
            <Button href="/tips" variant="secondary">
              Ver todos los tips
            </Button>
          }
        />
      </FadeIn>

      <StaggerFadeIn stagger={0.08}>
        <ul className="mt-12 grid gap-x-10 md:mt-16 md:grid-cols-3">
          {tips.map((t) => (
            <li key={t.slug} className="border-t border-[var(--line)]">
              <Link href={`/tips/${t.slug}`} className="group block py-7 md:py-8">
                <span className="t-index uppercase">
                  {t.categoria} · {t.minutos} min
                </span>
                <span className="t-h3 mt-4 block text-white">{t.titulo}</span>
                <span className="t-body mt-3 block">{t.descripcion}</span>
                <span className="mt-6 inline-flex min-h-11 items-center text-[14px] font-bold text-[var(--silver)] underline-offset-[6px] group-hover:text-white group-hover:underline md:min-h-0">
                  Leer el tip
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </StaggerFadeIn>
    </Section>
  )
}
