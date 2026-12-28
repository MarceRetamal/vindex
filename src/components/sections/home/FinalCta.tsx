import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'

export function FinalCta() {
  return (
    <Section className="pt-8 md:pt-16">
      <FadeIn>
        <div data-glass className="glass glass-strong relative overflow-hidden rounded-[28px] px-6 py-12 md:rounded-[40px] md:px-16 md:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(199,204,211,0.07),transparent_65%)]" />
          <p className="t-label">Consulta confidencial</p>

          <h2 className="vindex-section-title mt-7 max-w-[20ch] !text-[clamp(2.1rem,3.2vw,3.8rem)]">
            Contanos qué pasó. Te explicamos qué podés hacer.
          </h2>

          <p className="mt-7 max-w-[46ch] text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Tu consulta es confidencial y está protegida por el secreto profesional. Respondemos en un plazo máximo de
            24 horas hábiles.
          </p>

          <div className="mt-10">
            <Button href="/evaluacion">Contar mi caso</Button>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
