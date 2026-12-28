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
  title: 'Consulta jurídica en La Plata',
  description:
    'Contanos qué pasó y compartí la información necesaria para una primera revisión. La Plata y Provincia de Buenos Aires.',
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
    title: 'Nos ponemos en contacto',
    description: 'Si necesitamos ampliar la información, utilizaremos los datos de contacto que indiques.',
  },
]

export default function EvaluacionPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Contanos tu caso' }]} />

      <PageIntro
        title="Contanos qué pasó. Te decimos qué podés hacer."
        description="La información se utiliza para revisar tu consulta y se trata con la reserva correspondiente. Enviá solo los datos necesarios para explicar la situación."
      />

      {/* El formulario va primero en el DOM (y en el celular); en escritorio los pasos quedan a la izquierda. */}
      <div className="mt-10 grid items-start gap-10 md:mt-14 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn delay={0.1}>
          <div className="space-y-5">
            <div className="rounded-[20px] border border-[var(--border-accent)] bg-white/[0.03] p-6">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-bright)]">
                Tratamiento de la información
              </p>
              <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
                La información que compartís se trata con reserva. Evitá incluir datos sensibles de terceros que no
                sean necesarios para explicar el problema.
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
