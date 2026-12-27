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
const parrafo = 'max-w-3xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-[16px]'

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
          <div data-glass className="glass flex flex-col items-center gap-6 rounded-[28px] p-6 text-center sm:flex-row sm:items-center sm:text-left md:p-8">
            {/* unoptimized: la foto es un .webp chico de /public; el sitio no usa el optimizador de imágenes de Next en Cloudflare. */}
            <Image
              unoptimized
              src={credentials.photoSrc}
              alt={credentials.fullName}
              width={160}
              height={160}
              className="h-28 w-28 shrink-0 rounded-full border border-[var(--border-strong)] object-cover object-top grayscale-[10%] contrast-[1.05] md:h-36 md:w-36"
            />
            <div className="space-y-1.5">
              <p className="text-xl font-bold text-white md:text-2xl">{credentials.fullName}</p>
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--vindex-silver)]">
                Abogado
              </p>
              <p className="text-[14px] text-[var(--text-secondary)]">{credentials.university}</p>
            </div>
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
              El estudio tiene sede en La Plata y actúa ante los tribunales de la Provincia de Buenos Aires. Las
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
            Dónde estamos
          </SectionTitle>
          <FadeIn delay={0.05}>
            <div data-glass className="glass overflow-hidden rounded-[28px]">
              <iframe
                title="Ubicación de VINDEX LEGAL — Av. 13 N° 821, La Plata"
                src="https://www.google.com/maps?q=Av.+13+821,+La+Plata,+Buenos+Aires,+Argentina&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, filter: 'grayscale(15%) contrast(1.05)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-col gap-1 border-t border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Av. 13 N° 821, La Plata, Provincia de Buenos Aires.
                </p>
                <a href="https://www.google.com/maps/search/?api=1&query=Av.+13+821,+La+Plata,+Buenos+Aires,+Argentina" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center md:min-h-0 text-[13px] font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-bright)]">Cómo llegar →</a>
              </div>
            </div>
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
              El Dr. Retamal escribe las guías del{' '}
              <Link href="/blog" className={enlace}>
                blog
              </Link>{' '}
              y los{' '}
              <Link href="/tips" className={enlace}>
                tips
              </Link>{' '}
              del sitio: explicaciones prácticas sobre familia, trabajo, salud y discapacidad, accidentes, sucesiones y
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