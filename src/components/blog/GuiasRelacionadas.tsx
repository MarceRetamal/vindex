import { FadeIn } from '@/components/motion/FadeIn'
import { LinkList } from '@/components/ui/LinkList'
import { Overline } from '@/components/ui/Overline'
import { formatearFecha, type Nota } from '@/lib/blog'

/** Lista de guías del blog (con fecha de publicación) para las páginas de servicio. */
export function GuiasRelacionadas({ notas, delay = 0 }: { notas: Nota[]; delay?: number }) {
  if (notas.length === 0) return null
  return (
    <FadeIn delay={delay}>
      <Overline>Guías para leer</Overline>
      <LinkList
        className="mt-4 space-y-3"
        items={notas.map((n) => ({
          href: `/blog/${n.slug}`,
          texto: n.titulo,
          extra: <span className="ml-2 text-[12px] text-[var(--text-muted)]">{formatearFecha(n.fecha)}</span>,
        }))}
      />
    </FadeIn>
  )
}
