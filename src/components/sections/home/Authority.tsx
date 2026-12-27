import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { HORARIO } from '@/data/evaluador'
import { redesSociales } from '@/data/site'

// Quién dirige cada caso. Solo datos verificables del manual de marca 2026 (§7) y del evaluador.
// Sin domicilio: el estudio atiende en toda la Provincia de Buenos Aires.
const perfilGoogle = redesSociales.find((r) => r.red === 'google')?.href

const datos = [
  { termino: 'Formación', valor: 'Abogado, Universidad Nacional de La Plata' },
  { termino: 'Matrícula', valor: 'Colegio de Abogados de La Plata, T° LXVI F° 263' },
  { termino: 'Fuero federal', valor: 'Matrícula habilitante' },
  { termino: 'Atención', valor: HORARIO.texto.charAt(0).toUpperCase() + HORARIO.texto.slice(1) },
]

export function Authority() {
  return (
    <Section id="estudio">
      <FadeIn>
        <SectionHeading
          index="03"
          label="La dirección"
          title="Cada caso tiene un responsable con nombre propio."
          lead="VINDEX LEGAL no es una firma anónima: cada caso es evaluado y dirigido por el Dr. Marcelo F. Retamal."
        />
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mt-12 grid gap-10 border-t border-[var(--line)] pt-10 md:mt-16 md:grid-cols-[13rem_1fr] md:gap-16 md:pt-14">
          <div className="flex items-center gap-5 md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/marcelo-retamal.webp"
              alt="Dr. Marcelo F. Retamal, director de VINDEX LEGAL"
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-24 w-24 rounded-full border border-[var(--border-strong)] object-cover grayscale md:h-40 md:w-40"
            />
            <p className="md:mt-6">
              <span className="block text-lg font-bold text-white">Dr. Marcelo F. Retamal</span>
              <span className="t-index mt-1 block uppercase">Director</span>
            </p>
          </div>

          <div>
            <dl className="border-b border-[var(--line)]">
              {datos.map((d) => (
                <div key={d.termino} className="grid gap-1 border-t border-[var(--line)] py-5 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="t-index uppercase sm:pt-1">{d.termino}</dt>
                  <dd className="text-base leading-7 text-white md:text-[1.0625rem]">{d.valor}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="/direccion" variant="secondary">
                Conocer la dirección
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
