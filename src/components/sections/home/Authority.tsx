import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { HORARIO } from '@/data/evaluador'
import { redesSociales } from '@/data/site'

// Quién atiende y dónde. Solo datos verificables: formación, dirección, horario
// (el mismo que usa el evaluador) y el perfil de Google con las reseñas reales.
const perfilGoogle = redesSociales.find((r) => r.red === 'google')?.href

const datos = [
  { termino: 'Formación', valor: 'Abogado, Universidad Nacional de La Plata (UNLP)' },
  { termino: 'Estudio', valor: 'Avenida 13 N° 821, La Plata (B1900THK)' },
  { termino: 'Atención', valor: HORARIO.texto.charAt(0).toUpperCase() + HORARIO.texto.slice(1) },
]

export function Authority() {
  return (
    <Section id="estudio">
      <FadeIn>
        <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/marcelo-retamal.webp"
            alt="Marcelo Fabián Retamal, abogado y director de VINDEX LEGAL"
            width={320}
            height={320}
            loading="lazy"
            decoding="async"
            className="h-32 w-32 rounded-full border border-[var(--border-strong)] object-cover md:h-40 md:w-40"
          />

          <div className="space-y-7">
            <div className="space-y-3">
              <h2 className="text-3xl leading-tight sm:text-4xl md:text-5xl">Marcelo Fabián Retamal</h2>
              <p className="max-w-2xl text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
                VINDEX LEGAL no es una firma anónima: cada caso es evaluado y dirigido por su director. Ejerce en La
                Plata y en toda la Provincia de Buenos Aires.
              </p>
            </div>

            <dl className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {datos.map((d) => (
                <div key={d.termino} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">{d.termino}</dt>
                  <dd className="text-[15px] leading-7 text-[var(--text-primary)] md:text-base">{d.valor}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="/direccion" variant="secondary">
                Conocer al director
              </Button>
              {perfilGoogle ? (
                <Button href={perfilGoogle} external variant="secondary">
                  Ver reseñas en Google
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
