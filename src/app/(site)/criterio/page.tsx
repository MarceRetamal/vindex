import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/metadata'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import Link from 'next/link'
import { PageIntro } from '@/components/ui/PageIntro'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageShell } from '@/components/ui/PageShell'

export const metadata: Metadata = buildMetadata({
  title: 'Criterio jurídico del estudio en La Plata',
  description:
    'Cómo VINDEX LEGAL revisa los hechos, identifica las opciones jurídicas y explica los riesgos antes de recomendar una actuación. La Plata.',
  path: '/criterio',
})

const principles = [
  {
    num: 'I.',
    title: 'Comprender los hechos',
    description:
      'Antes de recomendar una medida, necesitamos reconstruir qué ocurrió, quiénes intervinieron y qué documentación existe. Separamos los hechos comprobables de las suposiciones y señalamos qué información todavía falta.',
  },
  {
    num: 'II.',
    title: 'Identificar el marco jurídico',
    description:
      'Analizamos las normas aplicables, la competencia de los organismos o tribunales, los plazos y los requisitos de cada vía. Cuando una cuestión depende de una interpretación discutida, lo explicamos en lugar de presentarla como una certeza.',
  },
  {
    num: 'III.',
    title: 'Comparar alternativas y riesgos',
    description:
      'Evaluamos las opciones disponibles — negociación, reclamo administrativo, mediación o proceso judicial — considerando sus requisitos, costos, tiempos posibles y consecuencias. No todos los conflictos requieren iniciar un juicio.',
  },
  {
    num: 'IV.',
    title: 'Actuar con fundamento y seguimiento',
    description:
      'Una vez definido el alcance de la intervención, cada presentación o gestión debe responder a los hechos, la prueba y el objetivo acordado. Informamos los pasos relevantes y revisamos la estrategia si cambian las circunstancias.',
  },
]

export default function CriterioPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Criterio VINDEX' }]} />

      <PageIntro
        eyebrow="Criterio de trabajo"
        title="Entender el problema antes de recomendar cómo actuar."
        description="Cada situación se analiza según sus hechos, la documentación disponible, las normas aplicables y los plazos. Explicamos las alternativas posibles y las limitaciones de cada una."
      />

      <div className="mt-10 md:mt-14">
        <StaggerFadeIn delay={0.1} stagger={0.15}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
            {principles.map((item) => (
              <div key={item.num} className="border-t border-[var(--border-strong)] pt-8">
                <span className="block font-mono text-lg font-bold text-[var(--accent)] mb-4">{item.num}</span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 tracking-tight leading-tight">{item.title}</h2>
                <p className="text-[15.5px] leading-relaxed text-[var(--text-secondary)] md:text-[17px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </StaggerFadeIn>
      </div>

      <div className="mt-12 md:mt-16 glass glass-strong p-8 md:p-12 rounded-[32px] relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
         <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight mb-2">Una decisión informada empieza por conocer los hechos y las opciones.</h3>
              <p className="text-[var(--text-secondary)] m-0">La actuación se define después de revisar la documentación y el marco jurídico.</p>
            </div>
            <Link href="/evaluacion" className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--accent)] text-[var(--bg-deep)] px-8 py-3.5 font-bold transition-all hover:bg-[var(--accent-bright)] hover:scale-[1.02]">
                Solicitar Evaluación del Caso
            </Link>
         </div>
      </div>
    </PageShell>
  )
}
