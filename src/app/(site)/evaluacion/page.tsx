import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/metadata'
import { EvaluationForm } from '@/components/forms/EvaluationForm'
import { FadeIn } from '@/components/motion/FadeIn'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageIntro } from '@/components/ui/PageIntro'
import { PageShell } from '@/components/ui/PageShell'
import { RowList } from '@/components/ui/RowList'
import { SectionTitle } from '@/components/ui/SectionTitle'

export const metadata: Metadata = buildMetadata({
  title: 'Consulta jurídica confidencial en La Plata',
  description:
    'Contanos qué pasó y te decimos qué podés hacer. Consulta confidencial con respuesta en un plazo máximo de 24 horas hábiles. La Plata y provincia.',
  path: '/evaluacion',
})

const steps = [
  {
    title: 'Nos contás tu caso',
    description: 'Con tus palabras, sin tecnicismos. Alcanza con lo básico.',
  },
  {
    title: 'Lo revisamos',
    description: 'Vemos qué opciones tenés, qué plazos corren y qué documentación conviene reunir.',
  },
  {
    title: 'Te llamamos',
    description: 'En un plazo máximo de 24 horas hábiles te explicamos cómo seguir.',
  },
]

export default function EvaluacionPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Contanos tu caso' }]} />

      <PageIntro
        title="Contanos qué pasó. Te decimos qué podés hacer."
        description="Tu consulta es confidencial. Respondemos en un plazo máximo de 24 horas hábiles."
      />

      {/* El formulario va primero en el DOM (y en el celular); en escritorio los pasos quedan a la izquierda. */}
      <div className="mt-10 grid items-start gap-10 md:mt-14 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn delay={0.1}>
          <div className="space-y-5">
            <div className="rounded-[20px] border border-[var(--border-accent)] bg-white/[0.03] p-6">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-bright)]">
                Confidencialidad
              </p>
              <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
                Lo que contás está protegido por el secreto profesional. Cuanto más claro sea lo que pasó, mejor
                podemos orientarte.
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                El plazo de 24 horas hábiles no corre en feriados ni durante la feria judicial de enero.
              </p>
            </div>
            <EvaluationForm />
          </div>
        </FadeIn>

        <div className="lg:order-first">
          <SectionTitle className="mb-6">Cómo sigue</SectionTitle>
          <RowList items={steps} pasos />
        </div>
      </div>
    </PageShell>
  )
}
