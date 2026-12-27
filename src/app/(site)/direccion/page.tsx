import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import { FadeIn } from '@/components/motion/FadeIn'
import { PageCta } from '@/components/ui/PageCta'
import { PageIntro } from '@/components/ui/PageIntro'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageShell } from '@/components/ui/PageShell'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { LinkList } from '@/components/ui/LinkList'
import { AREAS, OTROS_SERVICIOS } from '@/data/areas'
import { obtenerNota } from '@/lib/blog'

export const metadata: Metadata = buildMetadata({
  title: 'Marcelo F. Retamal, abogado en La Plata',
  description:
    'Marcelo Fabián Retamal, abogado (UNLP) y director de VINDEX LEGAL en La Plata. Familia, laboral, ART, salud y discapacidad, accidentes, penal y sucesiones.',
  path: '/direccion',
})

const credentials = {
  fullName: 'Dr. Marcelo Fabián Retamal',
  university: 'Universidad Nacional de La Plata (UNLP)',
  photoSrc: '/marcelo-retamal.webp',
}

// Las mismas siete áreas que la home, /areas y el schema.
const areasOfPractice = [
  ...AREAS.map((a) => ({ href: `/${a.slug}`, nombre: a.nombre })),
  ...OTROS_SERVICIOS.map((s) => ({ href: s.href, nombre: s.titulo })),
]

// Las notas más leídas según Search Console (nov. 2026).
const notasDestacadas = [
  'amparo-por-mora-andis-pension-no-contributiva',
  'cuota-alimentaria-cuanto-corresponde-hasta-cuando',
  'no-me-dejan-ver-a-mis-hijos-impedimento-contacto',
]
  .map((slug) => obtenerNota(slug))
  .filter((nota) => nota !== undefined)
  .map((nota) => ({ href: `/blog/${nota.slug}`, texto: nota.titulo }))

const enlace = 'text-[var(--text-primary)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60'
const parrafo = 'max-w-3xl t-body'

export default function DireccionPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Dirección del estudio' }]} />

      <PageIntro
        eyebrow="Dirección del Estudio"
        title="Quién responde por cada caso."
        description="VINDEX LEGAL no es una firma anónima: cada caso es evaluado y dirigido por el Dr. Marcelo F. Retamal, abogado egresado de la Universidad Nacional de La Plata."
      />

      <div className="mt-10 md:mt-14">
        <FadeIn>
          <div className="grid gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-[13rem_1fr] md:gap-16 md:pt-14">
            <div className="flex items-center gap-5 md:block">
              {/* unoptimized: la foto es un .webp chico de /public; el sitio no usa el optimizador de imágenes de Next en Cloudflare. */}
              <Image
                unoptimized
                src={credentials.photoSrc}
                alt={credentials.fullName}
                width={160}
                height={160}
                className="h-24 w-24 shrink-0 rounded-full border border-[var(--border-strong)] object-cover object-top grayscale md:h-40 md:w-40"
              />
              <p className="md:mt-6">
                <span className="block text-lg font-bold text-white">{credentials.fullName}</span>
                <span className="t-index mt-1 block uppercase">Director</span>
              </p>
            </div>
            {/* Credenciales del manual de marca 2026 (§7). */}
            <dl className="border-b border-[var(--line)]">
              {[
                ['Formación', `Abogado, ${credentials.university}`],
                ['Matrícula', 'Colegio de Abogados de La Plata, T° LXVI F° 263'],
                ['Fuero federal', 'Matrícula habilitante'],
                ['Cobertura', 'Toda la Provincia de Buenos Aires'],
              ].map(([t, v]) => (
                <div key={t} className="grid gap-1 border-t border-[var(--line)] py-5 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="t-index uppercase sm:pt-1">{t}</dt>
                  <dd className="text-base leading-7 text-white md:text-[1.0625rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>

        <div className="mt-14">
          <SectionTitle className="mb-5">Cómo trabaja</SectionTitle>
          <FadeIn delay={0.05}>
            <p className={parrafo}>
              Cada consulta la lee y la evalúa personalmente el Dr. Retamal, sin intermediarios. Antes de proponer
              cualquier medida, se reconstruye qué pasó, qué documentación existe y qué plazos están corriendo. Recién
              entonces se define la vía: negociación, reclamo administrativo o juicio. El método está explicado en{' '}
              <Link href="/criterio" className={enlace}>
                Criterio
              </Link>{' '}
              y en{' '}
              <Link href="/sistema" className={enlace}>
                Sistema
              </Link>
              .
            </p>
          </FadeIn>
        </div>

        <div className="mt-14">
          <SectionTitle className="mb-5">Dónde actúa</SectionTitle>
          <FadeIn delay={0.05}>
            <p className={parrafo}>
              El estudio actúa ante los tribunales de toda la Provincia de Buenos Aires. Las
              consultas se reciben por el{' '}
              <Link href="/evaluacion" className={enlace}>
                formulario de evaluación
              </Link>{' '}
              o por WhatsApp, con respuesta dentro de las 24 horas hábiles.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14">
          <SectionTitle className="mb-5">
            Áreas de actuación
          </SectionTitle>
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {areasOfPractice.map((area) => (
                <Link
                  key={area.href}
                  href={area.href}
                  className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-white"
                >
                  {area.nombre}
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="mt-14">
          <SectionTitle className="mb-5">Guías del blog</SectionTitle>
          <FadeIn delay={0.1}>
            <p className={parrafo}>
              Las guías del{' '}
              <Link href="/blog" className={enlace}>
                blog
              </Link>{' '}
              y los{' '}
              <Link href="/tips" className={enlace}>
                tips
              </Link>{' '}
              explican situaciones concretas de familia, trabajo, salud y discapacidad, accidentes, sucesiones y
              defensa penal, con las normas vigentes y la fecha de su última actualización.
            </p>
            <LinkList items={notasDestacadas} className="mt-6 space-y-3" />
          </FadeIn>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <PageCta
          title="Un caso mal dirigido no se corrige con una mejor estrategia después."
          description="Se decide ahora, con quién lo confía."
          buttonHref="/evaluacion"
          buttonLabel="Solicitar Evaluación del Caso"
        />
      </div>
    </PageShell>
  )
}