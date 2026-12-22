// Portada de nota. Imagen decorativa (alt vacío): el título ya está en el texto.
// Usa <img> común para no depender de la optimización de imágenes de Next
// en Cloudflare; las portadas son livianas (SVG o WebP).
// `prioritaria`: la portada de arriba de una nota es lo más grande de la
// pantalla (el LCP), así que se pide de inmediato en vez de esperar al scroll.
export function Cover({ src, className = '', prioritaria = false }: { src: string; className?: string; prioritaria?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={1200}
      height={630}
      loading={prioritaria ? 'eager' : 'lazy'}
      fetchPriority={prioritaria ? 'high' : 'auto'}
      decoding="async"
      className={`aspect-[1200/630] w-full object-cover ${className}`}
    />
  )
}
