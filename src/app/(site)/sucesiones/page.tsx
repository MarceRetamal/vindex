import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerFadeIn } from '@/components/motion/StaggerFadeIn'
import { RowList } from '@/components/ui/RowList'
import { JsonLd } from '@/components/seo/JsonLd'
import { serviceSchema } from '@/lib/schema'
import { SITE_URL } from '@/data/site'
import { PageCta } from '@/components/ui/PageCta'
import { PageIntro } from '@/components/ui/PageIntro'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageShell } from '@/components/ui/PageShell'
import { SectionTitle } from '@/components/ui/SectionTitle'

const metaTitulo = 'Abogado en Sucesiones en La Plata'
const metaDescripcion =
  'Sucesiones simples y particiones con herederos en desacuerdo en La Plata y provincia de Buenos Aires. Relevamiento patrimonial y partición ordenada.'

export const metadata: Metadata = buildMetadata({
  title: metaTitulo,
  description: metaDescripcion,
  path: '/sucesiones',
})

const situations = [
  {
    title: 'Sucesión sin conflicto entre herederos',
    description:
      'Cuando existe acuerdo, se revisan los bienes, la documentación y los requisitos para iniciar la sucesión y avanzar en sus distintas etapas.',
  },
  {
    title: 'Un heredero no colabora o dilata',
    description:
      'La falta de acuerdo puede requerir actuaciones judiciales adicionales. La vía para avanzar depende de la etapa, de los bienes y de la situación de cada heredero.',
  },
  {
    title: 'Desacuerdo sobre cómo dividir los bienes',
    description:
      'La partición exige identificar los bienes, las deudas, los derechos de cada heredero y las alternativas de adjudicación o venta. Si hay diferencias, deben evaluarse con la documentación del caso.',
  },
  {
    title: 'Bienes sin escriturar o con administración informal',
    description:
      'Inmuebles con títulos pendientes, cuentas sin rendición o bienes utilizados por un solo heredero requieren revisar la titularidad y las medidas necesarias para documentar y ordenar la situación.',
  },
]

const faqs = [
  {
    q: '¿Hay un plazo para iniciar la sucesión?',
    a: 'No hay un plazo perentorio para iniciarla, pero cuanto más tiempo pasa, más difícil es reconstruir la documentación y más probable es que aparezcan desacuerdos entre herederos sobre el uso de los bienes en el ínterin.',
  },
  {
    q: '¿Se puede vender un bien antes de terminar la sucesión?',
    a: 'Depende del bien, de la etapa y de los requisitos registrales. La declaratoria de herederos o la aprobación del testamento suele ser necesaria, pero ciertas operaciones pueden instrumentarse con intervención judicial o notarial conforme a las reglas aplicables. No conviene firmar una venta sin revisar previamente el título y la documentación.',
  },
  {
    q: '¿Qué pasa si un heredero no quiere firmar ni presentarse?',
    a: 'El proceso no queda condicionado a la voluntad de un solo heredero. Existen vías procesales para avanzar igual, según el caso.',
  },
  {
    q: '¿Una sucesión sin conflicto es más barata o más rápida con un estudio grande o uno chico?',
    a: 'Depende de la documentación, del juzgado, de los informes y registros, de la existencia de desacuerdos y de las gestiones pendientes. Un seguimiento ordenado ayuda a evitar demoras atribuibles a documentación incompleta o trámites sin impulsar, pero no controla los tiempos de los organismos.',
  },
]

export default function SucesionesPage() {
  return (
    <PageShell>
      <JsonLd
        data={serviceSchema({
          nombre: metaTitulo,
          tipo: 'Sucesiones',
          descripcion: metaDescripcion,
          url: `${SITE_URL}/sucesiones`,
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <Breadcrumbs items={[{ name: 'Áreas', href: '/areas' }, { name: 'Sucesiones' }]} />

      <PageIntro
        title="Abogado de sucesiones en La Plata"
        description="Revisamos la documentación, la composición del patrimonio y la situación de los herederos. Explicamos las etapas judiciales y, cuando se cumplen los requisitos legales, las actuaciones posteriores que pueden continuarse extrajudicialmente."
      />

      <div className="mt-10 md:mt-14">
        <SectionTitle className="mb-6">
          Situaciones que atendemos
        </SectionTitle>
        <RowList items={situations} />
      </div>

      <div className="mt-12 md:mt-16">
        <SectionTitle className="mb-6">
          Preguntas frecuentes
        </SectionTitle>
        <StaggerFadeIn stagger={0.08}>
          <div className="grid gap-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="glass group rounded-[24px] p-6"
              >
                <summary className="cursor-pointer list-none font-bold text-white text-[16px] flex justify-between items-center gap-4">
                  {f.q}
                  <span className="text-[var(--accent)] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 t-body">{f.a}</p>
              </details>
            ))}
          </div>
        </StaggerFadeIn>
      </div>

      <FadeIn>
        <p className="mt-10 t-body">
          Guía relacionada:{' '}
          <Link href="/blog/cuanto-cuesta-tarda-sucesion-provincia-buenos-aires" className="font-medium text-[var(--accent)] underline-offset-4 hover:underline">
            Cómo se tramita y cuánto cuesta una sucesión en la Provincia de Buenos Aires →
          </Link>
        </p>
      </FadeIn>

      <div className="mt-12 md:mt-16">
        <PageCta
          eyebrow="Consulta inicial"
          title="Ordenar la documentación es el primer paso para avanzar."
          description="Compartí la información inicial y la documentación disponible para revisar el trámite, los bienes y los posibles próximos pasos."
          buttonHref="/evaluacion"
          buttonLabel="Solicitar Evaluación del Caso"
        />
      </div>
    </PageShell>
  )
}