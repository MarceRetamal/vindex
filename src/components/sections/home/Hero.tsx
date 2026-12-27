import { HeroStage } from '@/components/sections/home/HeroStage'
import { Button } from '@/components/ui/Button'
import { TrackedButton } from '@/components/analytics/TrackedButton'
import { Container } from '@/components/ui/Container'
import { whatsappUrl } from '@/data/site'

// Credenciales reales del manual de marca 2026 (§7). Son la prueba de autoridad de la portada.
const CREDENCIALES = [
  { termino: 'Matrícula', valor: 'CALP T° LXVI F° 263' },
  { termino: 'Fuero federal', valor: 'Matrícula habilitante' },
  { termino: 'Cobertura', valor: 'Toda la Provincia de Buenos Aires' },
  { termino: 'Respuesta', valor: '24 horas hábiles' },
]

export function Hero() {
  const wa = whatsappUrl()

  return (
    <section data-hero className="relative pb-14 pt-10 md:pb-20 md:pt-16 lg:pt-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
          <div>
            {/* Rótulo, H1 y bajada se pintan visibles de entrada, sin animación: son el LCP de la home. */}
            <p className="t-label">Abogados · Provincia de Buenos Aires</p>

            <h1 className="t-display mt-7 max-w-[15ch]">
              Lectura precisa del conflicto. <strong>Estrategia antes de actuar.</strong>
            </h1>

            <p className="t-lead mt-7 max-w-[44ch]">
              Familia, trabajo, accidentes, ART, amparos de salud, defensa penal y sucesiones. Cada caso se estudia
              antes de proponer un camino.
            </p>

            <div className="anim-rise mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ ['--d' as string]: '0.15s' }}>
              <Button href="/evaluacion">Contar mi caso</Button>
              {wa ? (
                <TrackedButton
                  href={wa}
                  external
                  variant="secondary"
                  evento="contact_whatsapp"
                  params={{ event_category: 'WhatsApp', event_label: 'Hero' }}
                >
                  Escribir por WhatsApp
                </TrackedButton>
              ) : null}
            </div>
          </div>

          <HeroStage />
        </div>

        <dl
          className="anim-rise mt-14 grid grid-cols-2 border-y border-[var(--line)] md:mt-20 md:grid-cols-4"
          style={{ ['--d' as string]: '0.3s' }}
        >
          {CREDENCIALES.map((c) => (
            <div key={c.termino} className="py-5 pr-4 md:py-7">
              <dt className="t-index uppercase">{c.termino}</dt>
              <dd className="mt-2 text-[15px] font-bold leading-snug text-white md:text-base">{c.valor}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
