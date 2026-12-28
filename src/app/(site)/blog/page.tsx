import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import { Cover } from '@/components/blog/Cover'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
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
    <div className="tema-claro min-h-screen bg-[#F6F3ED]">
      <div className="mx-auto w-full max-w-[1480px] px-5 pb-14 pt-7 sm:px-7 md:px-9 md:pt-10 lg:px-10">
        <Breadcrumbs items={[{ name: 'Blog' }]} />

        <header className="relative isolate mb-9 min-h-[300px] overflow-hidden rounded-[3px] border-b border-[#171B20]/10 pb-8 md:mb-12 md:min-h-[365px] md:pb-12">
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 -z-10 w-full bg-cover bg-[position:68%_38%] md:w-[59%]"
            style={{ backgroundImage: "url('/covers/blog-hero-justice.webp')" }}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#F6F3ED_0%,#F6F3ED_38%,rgba(246,243,237,0.92)_49%,rgba(246,243,237,0.24)_72%,rgba(246,243,237,0.02)_100%)] md:bg-[linear-gradient(90deg,#F6F3ED_0%,#F6F3ED_39%,rgba(246,243,237,0.92)_48%,rgba(246,243,237,0.18)_69%,rgba(246,243,237,0)_100%)]"
          />
          <div className="relative z-10 flex min-h-[300px] max-w-[780px] flex-col justify-center py-8 md:min-h-[365px] md:py-10">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.29em] text-[#8C6A39]">
              <span className="h-px w-8 bg-[#B08D57]" />
              Archivo jurídico VINDEX
            </p>
            <h1 className="max-w-[16ch] font-[Georgia] text-[clamp(2.8rem,5.3vw,5.1rem)] font-medium leading-[0.99] tracking-[-0.048em] text-[#111418]">
              Respuestas claras a problemas legales <span className="italic text-[#A17A42]">reales.</span>
            </h1>
            <p className="mt-6 max-w-[53ch] text-[15px] leading-7 text-[#4F555B] md:text-[17px] md:leading-8">
              Guías prácticas, análisis y explicaciones sobre tus derechos, para comprender qué dice la ley y tomar decisiones con información.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-bold uppercase tracking-[0.23em] text-[#596068] md:text-[10px]">
              <span className="h-px w-8 bg-[#B08D57]" />
              <span>Familia</span><span aria-hidden className="text-[#B08D57]">·</span>
              <span>Trabajo</span><span aria-hidden className="text-[#B08D57]">·</span>
              <span>Patrimonio</span><span aria-hidden className="text-[#B08D57]">·</span>
              <span>Defensa</span>
            </div>
          </div>
        </header>

        {notas.length === 0 ? (
          <EmptyState
            title="Estamos preparando las primeras guías."
            description="En breve vas a encontrar acá análisis y orientación sobre problemas jurídicos concretos."
          />
        ) : (
          <section
            aria-label="Guías y artículos jurídicos"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          >
            {notas.map((nota, index) => {
              const isFeatured = notas.length % 3 === 1 && index === notas.length - 1
              return (
              <article
                key={nota.slug}
                className={"group flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#171B20]/[0.11] bg-[#FFFEFC] shadow-[0_12px_30px_-25px_rgba(16,20,25,0.45)] transition duration-500 hover:-translate-y-1 hover:border-[#B08D57]/55 hover:shadow-[0_22px_42px_-25px_rgba(16,20,25,0.32)] " + (isFeatured ? "lg:col-span-3 lg:grid lg:grid-cols-[0.92fr_1.08fr]" : "")}
              >
                <Link
                  href={`/blog/${nota.slug}`}
                  aria-label={`Leer: ${nota.titulo}`}
                  className={"relative block overflow-hidden bg-[#111820] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#B08D57] " + (isFeatured ? "lg:h-full" : "")}
                >
                  <div className={"relative aspect-[2.08/1] overflow-hidden " + (isFeatured ? "lg:aspect-auto lg:h-full lg:min-h-[255px]" : "")}>
                    {nota.imagen ? (
                      <Cover
                        src={nota.imagen}
                        className="!aspect-auto h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                      />
                    ) : (
                      <div aria-hidden className="h-full w-full bg-[radial-gradient(circle_at_70%_25%,rgba(176,141,87,0.35),transparent_38%),linear-gradient(135deg,#29333D,#080B10)]" />
                    )}
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#080B10]/46 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-[#E5D1A8]/80 bg-[#10151B]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur-sm">
                      {nota.materia}
                    </span>
                  </div>
                </Link>

                <div className={"flex flex-1 flex-col px-5 pb-5 pt-4 md:px-6 md:pb-6 " + (isFeatured ? "lg:justify-center lg:px-9 lg:py-8" : "")}>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#737980]">
                    <time dateTime={nota.fecha}>{formatearFecha(nota.fecha)}</time>
                    {nota.actualizado !== nota.fecha ? (
                      <>
                        <span aria-hidden className="h-1 w-1 rounded-full bg-[#B08D57]" />
                        <span>Actualizado</span>
                      </>
                    ) : null}
                  </div>

                  <h2 className="mt-3 font-[Georgia] text-[1.38rem] font-medium leading-[1.14] tracking-[-0.026em] text-[#161A1E] md:text-[1.52rem]">
                    <Link
                      href={`/blog/${nota.slug}`}
                      className="decoration-[#B08D57] decoration-1 underline-offset-4 transition-colors group-hover:underline"
                    >
                      {nota.titulo}
                    </Link>
                  </h2>

                  <p className="mt-3 line-clamp-3 text-[14px] leading-[1.62] text-[#555D64] md:text-[14.5px]">
                    {nota.copete}
                  </p>

                  <div className="mt-auto pt-5">
                    <Link
                      href={`/blog/${nota.slug}`}
                      className="inline-flex min-h-8 items-center gap-2 text-[12px] font-bold text-[#805B2B] transition-all group-hover:gap-3 hover:text-[#49351E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D57]"
                    >
                      Leer la guía completa
                      <span aria-hidden className="text-base leading-none">→</span>
                    </Link>
                  </div>
                </div>
              </article>
              )
            })}
          </section>
        )}

        <section
          aria-labelledby="blog-cta-title"
          className="relative mt-12 overflow-hidden rounded-[24px] bg-[#0A0F14] text-white shadow-[0_22px_55px_-34px_rgba(0,0,0,0.65)] md:mt-16 md:rounded-[30px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg,rgba(7,10,14,0.98) 0%,rgba(7,10,14,0.93) 38%,rgba(7,10,14,0.28) 72%,rgba(7,10,14,0.12) 100%),url('/covers/blog-cta-pen.webp')",
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
        >
          <div className="relative flex min-h-[230px] items-center px-6 py-9 md:min-h-[250px] md:px-11 md:py-11">
            <div className="max-w-[680px]">
              <p className="mb-4 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.29em] text-[#D6B77C]">
                <span className="h-px w-8 bg-[#B08D57]" />
                Evaluación jurídica
              </p>
              <h2
                id="blog-cta-title"
                className="max-w-[20ch] font-[Georgia] text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-white md:text-[2.7rem]"
              >
                Leer orienta. Una consulta resuelve.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[13px] leading-6 text-white/75 md:text-[14px]">
                Si tu situación necesita algo más que información general, contanos tu caso y te indicamos qué alternativas podés considerar.
              </p>
              <Link
                href="/evaluacion"
                className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#D6B77C] bg-[#C5A168] px-5 py-2.5 text-[11px] font-bold text-[#111418] shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_8px_20px_-12px_rgba(0,0,0,0.7)] transition hover:-translate-y-0.5 hover:bg-[#DCC18F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Contar mi caso <span aria-hidden className="text-base leading-none">→</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
