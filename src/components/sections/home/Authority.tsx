import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Section } from '@/components/ui/Section'
import { HORARIO } from '@/data/evaluador'
import { redesSociales } from '@/data/site'

const perfilGoogle = redesSociales.find((red) => red.red === 'google')?.href
const horario = HORARIO.texto.charAt(0).toUpperCase() + HORARIO.texto.slice(1)

const datos = [
  { termino: 'Formación', valor: 'Abogado · Universidad Nacional de La Plata (UNLP)' },
  { termino: 'Ámbito de actuación', valor: 'La Plata y toda la Provincia de Buenos Aires' },
  { termino: 'Atención', valor: horario },
]

export function Authority() {
  return (
    <Section id="estudio">
      <div className="space-y-8 md:space-y-10">
        <FadeIn>
          <div className="max-w-3xl space-y-3 md:space-y-4">
            <Eyebrow>Dirección del estudio</Eyebrow>
            <h2 className="vindex-section-title">Un abogado a cargo de cada caso.</h2>
            <p className="max-w-2xl text-[15px] leading-7 text-[var(--text-secondary)] md:text-base">
              La consulta se evalúa y dirige personalmente. Sabés quién analiza tu situación y quién responde por la
              estrategia jurídica.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div data-glass className="glass grid overflow-hidden rounded-[28px] md:grid-cols-[minmax(250px,0.72fr)_minmax(0,1.28fr)] md:rounded-[34px]">
            <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.015))] p-6 md:min-h-[360px] md:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(199,204,211,0.12),transparent_68%)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/marcelo-retamal.webp"
                alt="Marcelo Fabián Retamal, abogado y director de VINDEX LEGAL"
                width={320}
                height={320}
                loading="lazy"
                decoding="async"
                className="relative z-10 h-36 w-36 rounded-[22px] border border-white/15 object-cover object-top grayscale-[8%] md:h-52 md:w-52"
              />
              <h3 className="relative z-10 mt-6 text-2xl font-bold leading-tight text-white md:text-[1.8rem]">
                Dr. Marcelo F. Retamal
              </h3>
              <p className="relative z-10 mt-1 text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--silver)]">
                Abogado · Director
              </p>
            </div>

            <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
              <p className="max-w-xl text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
                VINDEX LEGAL trabaja con un criterio claro: comprender el conflicto, revisar la documentación y
                definir el camino procesal o extrajudicial adecuado para cada situación.
              </p>

              <dl className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {datos.map((dato) => (
                  <div key={dato.termino} className="grid gap-1 py-4 sm:grid-cols-[10.5rem_1fr] sm:gap-5">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--silver-deep)] sm:pt-1">
                      {dato.termino}
                    </dt>
                    <dd className="text-[14px] leading-6 text-[var(--text-primary)] md:text-[15px]">{dato.valor}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href="/direccion" variant="secondary">
                  Conocer al director
                </Button>
                {perfilGoogle ? (
                  <Button href={perfilGoogle} variant="secondary" external>
                    Ver reseñas en Google
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  )
}
