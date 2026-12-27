type PageIntroProps = {
  eyebrow?: string
  title: string
  description?: string
  className?: string
}

// Apertura de página interior: rótulo, titular Lato Bold y bajada Light, apilados y alineados a la izquierda.
// Sin FadeIn: es el primer pliegue y suele ser el elemento LCP; con data-reveal quedaba invisible hasta la
// hidratación y la transición, y el LCP móvil subía a ~7 s. El contenido de abajo conserva sus animaciones.
export function PageIntro({ eyebrow, title, description, className = '' }: PageIntroProps) {
  return (
    <div className={`max-w-4xl ${className}`}>
      {eyebrow ? <p className="t-label mb-7">{eyebrow}</p> : null}
      <h1 className="t-h1">{title}</h1>
      {description ? <p className="t-lead mt-7 max-w-[52ch]">{description}</p> : null}
    </div>
  )
}
