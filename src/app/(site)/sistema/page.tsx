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
    'Las cuatro fases del método VINDEX: lectura técnica, evaluación de riesgos, diseño de estrategia e intervención. Estudio jurídico en La Plata.',
  path: '/sistema',
})

const phases = [
  {
    num: '01',
    title: 'Lectura Técnica (Desarme del Conflicto)',
    description:
      'Revisión forense de hechos, documentación y encuadre normativo. Antes de cualquier movimiento jurídico, identificamos la estructura real del conflicto, las contingencias patrimoniales y procesales, y los factores críticos de riesgo de cada parte.',
    mitigations: ['Control de contingencias procesales', 'Evitación de confesiones implícitas', 'Cuantificación real del pasivo'],
  },
  {
    num: '02',
    title: 'Evaluación de Viabilidad y Riesgos',
    description:
      'Determinación técnica de líneas posibles de actuación. Mapeamos escenarios de negociación rápida, desgaste estructural o litigio frontal. Proyectamos costos, tiempos judiciales reales y la relación costo-beneficio de cada vía de acción.',
    mitigations: ['Cálculo de probabilidad de éxito', 'Presupuesto integral del litigio', 'Proyección de medidas cautelares'],
  },
  {
    num: '03',
    title: 'Arquitectura de Intervención (Estrategia)',
    description:
      'Construcción de la posición jurídica. No hacemos cartas documento o demandas aisladas: construimos muros de contención procesal y líneas de acción con fundamento sólido. Cada pieza documental responde a una lógica superior de conjunto.',
    mitigations: ['Estructuración de prueba sólida', 'Definición estratégica del foro competente', 'Anticipación de los movimientos de la contraparte'],
  },
  {
    num: '04',
    title: 'Ejecución Disciplinada Táctica',
    description:
      'Acción jurídica sostenida con dirección, seguimiento y consistencia estructural, sin margen para la improvisación o la distracción procesal. Sostenemos una presión procesal legítima y focalizada, orientada a negociaciones favorables o a una resolución judicial expedita.',
    mitigations: ['Presión extrajudicial documentada', 'Control estricto de plazos probatorios', 'Litigación activa en estrados'],
  },
]

export default function SistemaPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Sistema VINDEX' }]} />

      <PageIntro
        eyebrow="Arquitectura del Sistema VINDEX"
        title="Intervención Estratégica. Fases de ejecución crítica."
        description="El método no busca impresionar. Busca comprender, evaluar y actuar con precisión quirúrgica donde el margen de error es mínimo. Los movimientos aislados pierden juicios; la planificación sistemática ordena escenarios."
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
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-lg max-w-3xl">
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
          title="El sistema se adapta al conflicto, la contundencia permanece."
          description="Una evaluación técnica preliminar permite determinar qué fase de estructuración requiere su caso específico antes de avanzar."
        />
      </div>
    </PageShell>
  )
}
