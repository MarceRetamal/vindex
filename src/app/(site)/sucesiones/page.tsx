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
      'Hay acuerdo entre las partes pero el trámite no arranca. Ordenamos el relevamiento de bienes y llevamos el expediente de punta a punta.',
  },
  {
    title: 'Un heredero no colabora o dilata',
    description:
      'Alcanza con que uno de los herederos no responda o no firme para que el proceso quede trabado indefinidamente. Hay herramientas procesales para destrabarlo.',
  },
  {
    title: 'Desacuerdo sobre cómo dividir los bienes',
    description:
      'La partición es el momento donde más conflictos innecesarios aparecen. Un criterio técnico sobre la masa hereditaria evita que la disputa se alargue por percepciones, no por derecho.',
  },
  {
    title: 'Bienes sin escriturar o con administración informal',
    description:
      'Inmuebles no escriturados a nombre del causante, cuentas sin rendir, bienes usados por un solo heredero sin acuerdo. Se regulariza antes de que se vuelva litigioso.',
  },
]

const faqs = [
  {
    q: '¿Hay un plazo para iniciar la sucesión?',
    a: 'No hay un plazo perentorio para iniciarla, pero cuanto más tiempo pasa, más difícil es reconstruir la documentación y más probable es que aparezcan desacuerdos entre herederos sobre el uso de los bienes en el ínterin.',
  },
  {
    q: '¿Se puede vender un bien antes de terminar la sucesión?',
    a: 'En general no, hasta tanto se inscriba la declaratoria de herederos y se defina la titularidad. Vender antes de tiempo suele generar los conflictos más difíciles de resolver después.',
  },
  {
    q: '¿Qué pasa si un heredero no quiere firmar ni presentarse?',
    a: 'El proceso no queda condicionado a la voluntad de un solo heredero. Existen vías procesales para avanzar igual, según el caso.',
  },
  {
    q: '¿Una sucesión sin conflicto es más barata o más rápida con un estudio grande o uno chico?',
    a: 'No depende del tamaño del estudio, depende de que alguien lleve el expediente activamente. La demora habitual en sucesiones simples no es judicial, es de gestión.',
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
        description="El patrimonio parado no se cuida solo: se devalúa, o se disputa. VINDEX LEGAL lleva sucesiones simples de punta a punta y particiones donde los herederos no logran un acuerdo. Relevamiento patrimonial y evaluación confidencial del caso."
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
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
              </details>
            ))}
          </div>
        </StaggerFadeIn>
      </div>

      <FadeIn>
        <p className="mt-10 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Guía relacionada:{' '}
          <Link href="/blog/cuanto-cuesta-tarda-sucesion-provincia-buenos-aires" className="font-medium text-[var(--accent)] underline-offset-4 hover:underline">
            Cuánto cuesta y cuánto tarda una sucesión en la Provincia de Buenos Aires →
          </Link>
        </p>
      </FadeIn>

      <div className="mt-12 md:mt-16">
        <PageCta
          eyebrow="Evaluación confidencial"
          title="Cada mes que pasa sin resolver, el desacuerdo se vuelve más difícil de destrabar."
          description="La consulta inicial es confidencial y no lo compromete a nada hasta contar con un dictamen de viabilidad."
          buttonHref="/evaluacion"
          buttonLabel="Solicitar Evaluación del Caso"
        />
      </div>
    </PageShell>
  )
}