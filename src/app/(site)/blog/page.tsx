import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import { Cover } from '@/components/blog/Cover'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { PageShell } from '@/components/ui/PageShell'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatearFecha, obtenerNotas } from '@/lib/blog'

export const dynamic = 'force-static'

export const metadata: Metadata = buildMetadata({
  title: 'Blog Jurídico | VINDEX LEGAL',
  description:
    'Guías prácticas y análisis jurídico sobre derecho de familia, derecho laboral, accidentes de tránsito, sucesiones, discapacidad y defensa penal en La Plata y la Provincia de Buenos Aires.',
  path: '/blog',
})

export default function BlogPage() {
  const notas = obtenerNotas()

  return (
    <div className="tema-claro blog-editorial min-h-screen">
      <PageShell>
        <Breadcrumbs items={[{ name: 'Blog' }]} />

        <header className="relative mb-10 overflow-hidden border-b border-black/10 pb-9 md:mb-12 md:pb-12">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(176,141,87,0.13),transparent_68%)]" />
          <div className="relative grid gap-7 md:grid-cols-[1.12fr_0.88fr] md:items-end md:gap-12">
            <div>
              <p className="mb-5 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#8A6B3E]">
                <span className="h-px w-8 bg-[#B08D57]" />
                Archivo jurídico VINDEX
              </p>
              <h1 className="max-w-[15ch] font-[Georgia] text-[clamp(2.65rem,5.1vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.045em] text-[#111418]">
                Respuestas claras a problemas legales <span className="italic text-[#9A7847]">reales.</span>
              </h1>
            </div>

            <div className="max-w-[39rem] md:justify-self-end md:pb-2">
              <p className="max-w-[44ch] text-base leading-7 text-[#555B61] md:text-[1.08rem] md:leading-8">
                Guías, análisis y explicaciones prácticas sobre tus derechos, para comprender qué dice la ley y tomar decisiones con información.
              </p>
              <div className="mt-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777B80]">
                <span className="h-px w-9 bg-[#B08D57]" />
                Familia · Trabajo · Patrimonio · Defensa
              </div>
            </div>
          </div>
        </header>

        {notas.length === 0 ? (
          <EmptyState
            title="Estamos preparando las primeras guías."
            description="En breve vas a encontrar acá análisis y orientación sobre problemas jurídicos concretos."
          />
        ) : (
          <section aria-label="Guías y artículos jurídicos" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {notas.map((nota, index) => (
              <article
                key={nota.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-[19px] border border-[#171B20]/[0.10] bg-white shadow-[0_12px_34px_-28px_rgba(10,15,20,0.45)] transition duration-500 hover:-translate-y-1 hover:border-[#B08D57]/45 hover:shadow-[0_22px_42px_-26px_rgba(10,15,20,0.32)]"
              >
                <Link
                  href={`/blog/${nota.slug}`}
                  aria-label={`Leer: ${nota.titulo}`}
                  className="relative block overflow-hidden bg-[#111820] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#B08D57]"
                >
                  <div className="relative aspect-[1200/630] overflow-hidden">
                    {nota.imagen ? (
                      <Cover
                        src={nota.imagen}
                        prioritaria={index === 0}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                      />
                    ) : (
                      <div aria-hidden className="h-full w-full bg-[radial-gradient(circle_at_70%_25%,rgba(176,141,87,0.35),transparent_38%),linear-gradient(135deg,#29333D,#080B10)]" />
                    )}
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#080B10]/55 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/35 bg-[#10151B]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-white shadow-lg backdrop-blur-sm">
                      {nota.materia}
                    </span>
                    <span aria-hidden className="absolute right-4 top-4 font-serif text-sm italic text-white/75">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-4 md:px-6 md:pb-6">
                  <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#777C81]">
                    <time dateTime={nota.fecha}>{formatearFecha(nota.fecha)}</time>
                    {nota.actualizado !== nota.fecha ? (
                      <>
                        <span aria-hidden className="h-1 w-1 rounded-full bg-[#B08D57]" />
                        <span>Actualizado</span>
                      </>
                    ) : null}
                  </div>

                  <h2 className="mt-3 font-[Georgia] text-[1.34rem] font-medium leading-[1.16] tracking-[-0.025em] text-[#171B20] md:text-[1.42rem]">
                    <Link href={`/blog/${nota.slug}`} className="decoration-[#B08D57] decoration-1 underline-offset-4 transition-colors group-hover:underline">
                      {nota.titulo}
                    </Link>
                  </h2>

                  <p className="mt-3 line-clamp-3 text-[13px] leading-[1.65] text-[#62686E] md:text-[13.5px]">
                    {nota.copete}
                  </p>

                  <div className="mt-auto pt-5">
                    <Link
                      href={`/blog/${nota.slug}`}
                      className="inline-flex min-h-8 items-center gap-2 text-[11px] font-bold text-[#7E5D31] transition-all group-hover:gap-3 hover:text-[#4D391F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
                    >
                      Leer la guía completa
                      <span aria-hidden className="text-base leading-none">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        <section aria-labelledby="blog-cta-title" className="relative mt-12 overflow-hidden rounded-[24px] bg-[#0B1016] text-white shadow-[0_22px_55px_-34px_rgba(0,0,0,0.65)] md:mt-16 md:rounded-[30px]">
          <div aria-hidden className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_50%,rgba(176,141,87,0.18),transparent_42%),linear-gradient(105deg,#0B1016_0%,#151D25_60%,#080B10_100%)]" />
            <div className="absolute bottom-0 right-0 top-0 hidden w-[48%] opacity-90 md:block">
              {/* Ilustración decorativa vectorial; el mensaje y el CTA permanecen en HTML accesible. */}
              <svg viewBox="0 0 680 340" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="desk-metal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#D8C397" />
                    <stop offset=".45" stopColor="#80633D" />
                    <stop offset="1" stopColor="#E8D8B7" />
                  </linearGradient>
                  <linearGradient id="paper-light" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#D6D1C6" stopOpacity=".23" />
                    <stop offset="1" stopColor="#8F969A" stopOpacity=".04" />
                  </linearGradient>
                </defs>
                <path d="M50 268L590 170L720 220L180 330Z" fill="url(#paper-light)" stroke="#D8C397" strokeOpacity=".18" />
                <path d="M140 292L555 217" stroke="#C7A56B" strokeOpacity=".3" strokeWidth="2" />
                <g transform="translate(160 198) rotate(-13)">
                  <rect x="0" y="0" width="455" height="28" rx="14" fill="#151B21" stroke="url(#desk-metal)" strokeWidth="2" />
                  <path d="M24 7H365" stroke="#FFFFFF" strokeOpacity=".16" strokeWidth="2" />
                  <path d="M390 0H430L455 14L430 28H390Z" fill="url(#desk-metal)" />
                  <path d="M455 14L477 14" stroke="#E7D6B2" strokeWidth="3" />
                  <path d="M65 14H130" stroke="#D5C7AA" strokeWidth="2" strokeOpacity=".8" />
                </g>
                <g fill="none" stroke="url(#desk-metal)" strokeWidth="4" opacity=".55">
                  <path d="M540 56V170M485 170H595M510 170L540 56L570 170" />
                  <path d="M525 80H555M516 112H564" strokeOpacity=".6" />
                </g>
              </svg>
            </div>
          </div>

          <div className="relative grid gap-7 px-6 py-9 md:min-h-[220px] md:grid-cols-[1fr_0.75fr] md:items-center md:px-10 md:py-10">
            <div className="max-w-[43rem]">
              <p className="mb-4 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.28em] text-[#D5B779]">
                <span className="h-px w-7 bg-[#B08D57]" />
                Evaluación jurídica
              </p>
              <h2 id="blog-cta-title" className="max-w-[18ch] font-[Georgia] text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-white md:text-[2.55rem]">
                Leer orienta. Una consulta resuelve.
              </h2>
              <p className="mt-4 max-w-[48ch] text-sm leading-6 text-white/70 md:text-[14px]">
                Si tu situación necesita algo más que información general, contanos tu caso y te indicamos qué alternativas podés considerar.
              </p>
              <Link
                href="/evaluacion"
                className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#C9A66D] bg-[#B08D57] px-5 py-2.5 text-[11px] font-bold text-[#12161B] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_20px_-12px_rgba(0,0,0,0.7)] transition hover:-translate-y-0.5 hover:bg-[#D3B47C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Contar mi caso <span aria-hidden className="text-base leading-none">→</span>
              </Link>
            </div>
            <div aria-hidden className="hidden md:block" />
          </div>
        </section>
      </PageShell>
    </div>
  )
}
