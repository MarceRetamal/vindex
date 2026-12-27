import { HeroStage } from '@/components/sections/home/HeroStage'
import { Button } from '@/components/ui/Button'
import { TrackedButton } from '@/components/analytics/TrackedButton'
import { Container } from '@/components/ui/Container'
import { whatsappUrl } from '@/data/site'

export function Hero() {
  const wa = whatsappUrl()

  return (
    <section data-hero className="relative pb-10 pt-8 sm:pt-12 md:pb-14 md:pt-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-8">
          <div className="space-y-6 md:space-y-8">
            {/* H1 y bajada se pintan visibles de entrada, sin animación: son el LCP de la home. */}
            <h1 className="max-w-[13ch] text-[2.7rem] leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[5.2rem]">
              Abogados en La Plata para <span className="text-[var(--vindex-silver)]">tu problema legal</span>
            </h1>

            <p className="max-w-xl text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
              Familia, accidentes, trabajo y salud. Te explicamos tu caso en lenguaje claro y actuamos en toda la
              Provincia de Buenos Aires.
            </p>

            <div className="anim-rise flex flex-col gap-3 pt-1 sm:flex-row sm:gap-4" style={{ ['--d' as string]: '0.15s' }}>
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

            <p className="anim-rise text-[13px] leading-6 text-[var(--text-muted)]" style={{ ['--d' as string]: '0.3s' }}>
              Dr. Marcelo F. Retamal · Abogado (UNLP)
            </p>
          </div>

          <HeroStage />
        </div>
      </Container>
    </section>
  )
}
