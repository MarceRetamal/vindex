import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/metadata'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { PageCta } from '@/components/ui/PageCta'
import { PageIntro } from '@/components/ui/PageIntro'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageShell } from '@/components/ui/PageShell'

export const metadata: Metadata = buildMetadata({
  title: 'Método de trabajo jurídico en 4 fases',
  description:
    'Las etapas de trabajo de VINDEX LEGAL: revisión de hechos, análisis jurídico, evaluación de alternativas y actuación. La Plata.',
  path: '/sistema',
})

const phases = [
  {
    num: '01',
    title: 'Revisión de hechos y documentación',
    description:
      'Ordenamos la cronología del problema, identificamos a las personas y entidades involucradas y revisamos los documentos disponibles. También señalamos qué prueba o información falta para poder evaluar la situación.',
    mitigations: ['Cronología de los hechos', 'Revisión de contratos y comunicaciones', 'Identificación de documentación pendiente'],
  },
  {
    num: '02',
    title: 'Análisis jurídico y de competencia',
    description:
      'Determinamos qué normas pueden resultar aplicables, ante qué organismo o tribunal corresponde actuar y qué plazos deben atenderse. Distinguimos los puntos claros de aquellos que requieren prueba o interpretación.',
    mitigations: ['Normativa aplicable', 'Competencia y jurisdicción', 'Plazos y requisitos del trámite'],
  },
  {
    num: '03',
    title: 'Alternativas y alcance de la intervención',
    description:
      'Comparamos las vías disponibles, como negociación, mediación, reclamo administrativo o proceso judicial. Explicamos sus requisitos, costos previsibles, riesgos y límites antes de acordar cómo avanzar.',
    mitigations: ['Opciones de actuación', 'Costos y riesgos relevantes', 'Alcance y condiciones del servicio'],
  },
  {
    num: '04',
    title: 'Actuación y seguimiento',
    description:
      'Si se encomienda la intervención, preparamos y realizamos las gestiones acordadas, controlamos los plazos y comunicamos las novedades relevantes. La estrategia puede revisarse cuando aparecen hechos o pruebas nuevas.',
    mitigations: ['Presentaciones y gestiones acordadas', 'Control de plazos', 'Información sobre avances relevantes'],
  },
]

export default function SistemaPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Sistema VINDEX' }]} />

      <PageIntro
        eyebrow="Método de trabajo"
        title="Cuatro etapas para ordenar una consulta jurídica."
        description="El recorrido puede variar según el asunto, pero el criterio es constante: conocer los hechos, revisar el marco jurídico, explicar las alternativas y definir con claridad el alcance de la intervención."
      />

      <div className="mt-10 md:mt-14 relative">
        <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-[var(--border-strong)] via-[var(--border-strong)] to-transparent md:left-[35px]" />
        
        <StaggerFadeIn delay={0.1} stagger={0.2}>
          <div className="flex flex-col gap-12 md:gap-20">
            {phases.map((phase) => (
              <div key={phase.num} className="relative pl-16 md:pl-24">
                <div className="absolute left-0 top-1 items-center justify-center h-12 w-12 md:h-[72px] md:w-[72px] glass glass-strong rounded-full font-mono text-sm md:text-xl font-bold text-[var(--accent)] flex">
                  {phase.num}
                </div>
                
                <div className="space-y-4 md:space-y-6 pt-1 md:pt-4">
                  <h2 className="text-xl md:text-3xl font-bold text-white tracking-tight">{phase.title}</h2>
                  <p className="t-body md:text-lg max-w-3xl">
                    {phase.description}
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-3 mt-4">
                    {phase.mitigations.map((mit, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md">
                        <div className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        <span className="text-sm font-medium text-[var(--text-primary)]">{mit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </StaggerFadeIn>
      </div>

      <div className="mt-14 md:mt-16">
        <PageCta
          title="Cada asunto necesita una respuesta acorde a sus circunstancias."
          description="Compartí la información inicial para que podamos revisar el tema, los plazos y las posibles vías de actuación."
        />
      </div>
    </PageShell>
  )
}
