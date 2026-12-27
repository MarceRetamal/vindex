import Link from 'next/link'
import type { ReactNode } from 'react'

export type LinkListItem = { href: string; texto: string; /** Texto chico al lado del enlace (ej.: la fecha). */ extra?: ReactNode }

// Lista de enlaces subrayados que se usa en los bloques de "contenido
// relacionado" (notas, tips y páginas de área).
export function LinkList({ items, className }: { items: LinkListItem[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="text-[15px] font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-pure)] hover:decoration-[var(--text-muted)]"
          >
            {item.texto}
          </Link>
          {item.extra}
        </li>
      ))}
    </ul>
  )
}
