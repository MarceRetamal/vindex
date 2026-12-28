import { FadeIn } from '@/components/motion/FadeIn'
import { Button } from '@/components/ui/Button'

type PageCtaProps = {
  eyebrow?: string
  title: string
  description: string
  buttonLabel?: string
  buttonHref?: string
  /** Desactiva el revelado por IntersectionObserver en cierres críticos. */
  reveal?: boolean
}

export function PageCta({
  eyebrow = 'Evaluación jurídica',
  title,
  description,
  buttonLabel = 'Solicitar evaluación',
  buttonHref = '/evaluacion',
  reveal = true,
}: PageCtaProps) {
  const content = (
      <div data-glass className="glass glass-strong relative mt-14 overflow-hidden rounded-[28px] px-6 py-12 md:mt-16 md:rounded-[40px] md:px-14 md:py-16">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(199,204,211,0.07),transparent_65%)]" />
        <p className="t-label">{eyebrow}</p>
        <h2 className="t-h2 mt-6 max-w-[24ch]">{title}</h2>
        <p className="t-lead mt-6 max-w-[52ch]">{description}</p>
        <div className="mt-9">
          <Button href={buttonHref}>{buttonLabel}</Button>
        </div>
      </div>
  )

  return reveal ? <FadeIn>{content}</FadeIn> : content
}