import Link from 'next/link'
import { formatearFecha } from '@/lib/blog'

// Línea de autoría de notas y tips. Es la misma en los dos, y coincide con el
// marcado de datos (Article): autor, fecha de publicación y, solo si es
// distinta, fecha de actualización. Así lo que se ve es lo que se declara.
export function AutorLinea({ fecha, actualizado, minutos }: { fecha: string; actualizado: string; minutos: number }) {
  const fueActualizado = actualizado !== fecha
  return (
    <p className="mt-5 text-[13px] font-medium text-[var(--text-muted)]">
      Por{' '}
      <Link href="/direccion" rel="author" className="text-[var(--text-secondary)] underline-offset-4 hover:underline">
        Marcelo F. Retamal
      </Link>{' '}
      · Abogado (UNLP) · Publicado el <time dateTime={fecha}>{formatearFecha(fecha)}</time>
      {fueActualizado ? (
        <>
          {' '}
          · Actualizado el <time dateTime={actualizado}>{formatearFecha(actualizado)}</time>
        </>
      ) : null}{' '}
      · Lectura: {minutos} min
    </p>
  )
}
