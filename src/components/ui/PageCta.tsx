import Link from 'next/link'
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
  /** Variante editorial oscura para los artículos del blog. */
  variant?: 'default' | 'editorial'
}

export function PageCta({
  eyebrow = 'Evaluación jurídica',
  title,
  description,
  buttonLabel = 'Solicitar evaluación',
  buttonHref = '/evaluacion',
  reveal = true,
  variant = 'default',
}: PageCtaProps) {
  const content = variant === 'editorial' ? (
    <section
      aria-label={eyebrow}
      className="relative isolate mt-14 overflow-hidden rounded-[24px] border border-white/10 bg-[#080D12] text-white shadow-[0_24px_58px_-30px_rgba(0,0,0,0.72)] md:mt-16 md:rounded-[30px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg,rgba(6,10,14,0.98) 0%,rgba(6,10,14,0.94) 34%,rgba(6,10,14,0.66) 55%,rgba(6,10,14,0.14) 100%),url('/covers/blog-cta-pen.webp')",
        backgroundPosition: 'center right',
        backgroundSize: 'cover',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_50%,rgba(176,141,87,0.12),transparent_48%)]"
      />
      <div className="relative flex min-h-[255px] items-center px-6 py-9 sm:px-8 md:min-h-[285px] md:px-11 md:py-11">
        <div className="max-w-[660px]">
          <p className="mb-4 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.29em] text-[#D8BC88] md:text-[10px]">
            <span className="h-px w-8 bg-[#B08D57]" />
            {eyebrow}
          </p>
          <h2 className="max-w-[21ch] font-[Georgia] text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.25rem] md:text-[2.7rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-[13px] leading-6 text-white/75 md:text-[14px]">
            {description}
          </p>
          <Link
            href={buttonHref}
            className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#E0C28B] bg-gradient-to-b from-[#E1C18A] to-[#B98C4D] px-5 py-2.5 text-[11px] font-bold text-[#111418] shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_9px_22px_-12px_rgba(0,0,0,0.8)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4CEA8]"
          >
            {buttonLabel}
            <span aria-hidden className="text-base leading-none">→</span>
          </Link>
        </div>
      </div>
    </section>
  ) : (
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
