import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { obtenerTips, type Tip } from '@/lib/tips'
import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'

const DESTACADOS = [
  'obra-social-o-prepaga-niega-tratamiento-amparo',
  'sentencia-de-amparo-no-se-cumple',
  'no-me-pasan-la-cuota-alimentaria',
]

export function TipsPreview() {
  const todos = obtenerTips()
  const tips = DESTACADOS.map((slug) => todos.find((tip) => tip.slug === slug)).filter((tip): tip is Tip => Boolean(tip))
  const destacado = tips[0]
  const secundarios = tips.slice(1)

  if (!destacado) return null

  return (
    <Section variant="soft" id="tips">
      <div className="space-y-8 md:space-y-10">
        <FadeIn>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="max-w-3xl space-y-3 md:space-y-4">
              <Eyebrow>Guías y orientación</Eyebrow>
              <h2 className="vindex-section-title">Información jurídica para decidir con más claridad.</h2>
              <p className="max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base">
                Respuestas concretas para entender tus derechos y reconocer cuándo necesitás asesoramiento.
              </p>
            </div>
            <Button href="/tips" variant="secondary" className="shrink-0">
              Ver todos los tips
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)] lg:gap-5">
            <Link
              href={`/tips/${destacado.slug}`}
              data-glass
              className="glass glass-lift group flex min-h-[300px] flex-col justify-between rounded-[28px] p-7 md:min-h-[360px] md:p-10"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--silver)]">
                  {destacado.categoria} <span aria-hidden="true">·</span> {destacado.minutos} min de lectura
                </span>
                <h3 className="mt-8 max-w-[17ch] text-3xl font-bold leading-tight text-white md:text-[2.5rem]">
                  {destacado.titulo}
                </h3>
                <p className="mt-5 max-w-[54ch] text-[15px] leading-7 text-[var(--text-secondary)] md:text-base">
                  {destacado.descripcion}
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold text-[var(--silver)]">
                Leer la guía <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </Link>

            <div className="grid gap-4">
              {secundarios.map((tip) => (
                <Link
                  key={tip.slug}
                  href={`/tips/${tip.slug}`}
                  data-glass
                  className="glass glass-lift group flex min-h-[150px] flex-col justify-between rounded-[24px] p-6 md:p-7"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--silver-deep)]">
                    {tip.categoria} <span aria-hidden="true">·</span> {tip.minutos} min
                  </span>
                  <span className="mt-5 flex items-end justify-between gap-4">
                    <h3 className="text-lg font-bold leading-snug text-white md:text-xl">{tip.titulo}</h3>
                    <ArrowUpRight aria-hidden className="mb-1 h-5 w-5 shrink-0 text-[var(--silver)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  )
}
