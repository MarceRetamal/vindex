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

const metaTitulo = 'Abogado Penal Urgente en La Plata'
const metaDescripcion =
  'Defensa penal ante denuncias, medidas cautelares y citaciones urgentes en la Provincia de Buenos Aires. Evaluación confidencial en menos de 24 hs hábiles.'

export const metadata: Metadata = buildMetadata({
  title: metaTitulo,
  description: metaDescripcion,
  path: '/penal-urgente',
})

const scenarios = [
  {
    title: 'Recibió una notificación o citación',
    description:
      'IPP iniciada, citación a prestar declaración, medida cautelar notificada. El primer movimiento después de enterarse define la posición de todo lo que sigue.',
  },
  {
    title: 'Lo denunciaron y considera que es infundado',
    description:
      'Una denuncia falsa o exagerada no se resuelve sola ni se resuelve rápido. Se resuelve con encuadre técnico del expediente desde el primer escrito.',
  },
  {
    title: 'Está en el marco de un proceso de violencia de género',
    description:
      'Asistencia técnica en la instancia penal y en las medidas de protección conexas, con el mismo estándar de rigor procesal que cualquier otra causa.',
  },
  {
    title: 'Lo denunciaron por estafa o incumplimiento',
    description:
      'La frontera entre un conflicto civil y una imputación penal no siempre es clara para quien la recibe. Definirla primero cambia toda la estrategia.',
  },
]

const caseTags = ['Denuncias penales', 'Denuncias falsas', 'Violencia de género', 'Amenazas', 'Estafas']

const faqs = [
  {
    q: '¿Qué hago si me llegó una notificación de una IPP?',
    a: 'No responda ni se presente sin asesoramiento previo, incluso si considera que la situación es simple de explicar. El encuadre técnico del expediente en las primeras horas condiciona las etapas siguientes.',
  },
  {
    q: '¿Puedo hablar con la otra parte para resolverlo directamente?',
    a: 'En general no es recomendable una vez que hay una causa iniciada. Cualquier comunicación puede ser incorporada al expediente y usarse en un sentido no previsto.',
  },
  {
    q: '¿Una denuncia falsa se cae sola con el tiempo?',
    a: 'No necesariamente. Una denuncia sin fundamento puede avanzar igual si no se ataca su admisibilidad y su prueba de forma técnica y a tiempo.',
  },
  {
    q: '¿Atienden causas fuera de La Plata?',
    a: 'Sí. Actuamos en toda la Provincia de Buenos Aires, no solo en el Departamento Judicial de La Plata.',
  },
]

export default function PenalUrgentePage() {
  return (
    <PageShell>
      <JsonLd
        data={serviceSchema({
          nombre: metaTitulo,
          tipo: 'Defensa penal',
          descripcion: metaDescripcion,
          url: `${SITE_URL}/penal-urgente`,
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

      <Breadcrumbs items={[{ name: 'Áreas', href: '/areas' }, { name: 'Defensa penal urgente' }]} />

      <PageIntro
        title="Abogado penal urgente en La Plata"
        description="Lo urgente no es explicar lo que pasó: es ordenar lo que sigue. VINDEX LEGAL interviene en causas penales en toda la Provincia de Buenos Aires, con base en La Plata. Evaluación confidencial del expediente, sin costo, en menos de 24 hs hábiles."
      />

      <div className="mt-10 md:mt-14">
        <SectionTitle className="mb-6">
          Situaciones que atendemos
        </SectionTitle>
        <RowList items={scenarios} />
      </div>

      <FadeIn>
        <div className="mt-14 flex flex-wrap gap-2">
          {caseTags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-3 py-1.5 glass rounded-full text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </FadeIn>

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
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
              </details>
            ))}
          </div>
        </StaggerFadeIn>
      </div>

      <FadeIn>
        <p className="mt-10 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Guía relacionada:{' '}
          <Link href="/blog/citacion-penal-provincia-buenos-aires-que-hacer" className="font-medium text-[var(--accent)] underline-offset-4 hover:underline">
            Citación penal en la Provincia de Buenos Aires: qué hacer en las primeras 48 horas →
          </Link>
        </p>
      </FadeIn>

      <div className="mt-12 md:mt-16">
        <PageCta
          eyebrow="Evaluación confidencial"
          title="Cada hora que pasa sin encuadre técnico es una hora que juega para la otra parte."
          description="La consulta inicial es confidencial y no lo compromete a nada hasta contar con un dictamen de viabilidad."
          buttonHref="/evaluacion"
          buttonLabel="Solicitar Evaluación del Caso"
        />
      </div>
    </PageShell>
  )
}