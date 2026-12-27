import { HeroStage } from '@/components/sections/home/HeroStage'
import { Button } from '@/components/ui/Button'
import { TrackedButton } from '@/components/analytics/TrackedButton'
import { Container } from '@/components/ui/Container'
import { whatsappUrl } from '@/data/site'

export function Hero() {
  const wa = whatsappUrl()

  return (
    <section data-hero className="relative pb-12 pt-10 sm:pt-12 md:pb-16 md:pt-16 lg:pt-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.16fr)_minmax(360px,0.84fr)] lg:gap-5">
          <div className="relative z-10 max-w-[720px]">
            <p className="t-label">Estudio jurídico · La Plata</p>

            <h1 className="vindex-display mt-7 max-w-[18ch]">
              <span className="block">Abogados en La Plata</span>
              <span className="vindex-display-accent block">para tu problema legal.</span>
            </h1>

            <p className="mt-7 max-w-[54ch] text-base leading-7 text-[var(--text-secondary)] sm:text-[17px] sm:leading-8">
              Estrategia jurídica para conflictos complejos. Analizamos tu situación, te explicamos las alternativas
              y definimos cómo actuar. Trabajamos en La Plata y en toda la Provincia de Buenos Aires.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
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

            <p className="mt-5 text-[13px] leading-6 text-[var(--text-muted)]">
              Dr. Marcelo F. Retamal <span aria-hidden="true">·</span> Abogado (UNLP)
            </p>
          </div>

          <HeroStage />
        </div>
      </Container>
    </section>
  )
}
