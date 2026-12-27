'use client'

import { Button, type ButtonProps } from '@/components/ui/Button'
import { track } from '@/lib/track'

type TrackedButtonProps = Extract<ButtonProps, { href: string }> & {
  /** Nombre del evento que se envía a GA4 al hacer clic (ej.: contact_whatsapp). */
  evento: string
  params?: Record<string, string | number>
}

/** Botón-enlace que registra el clic en GA4. Permite medir desde componentes de servidor. */
export function TrackedButton({ evento, params, ...props }: TrackedButtonProps) {
  return <Button {...props} onClick={() => track(evento, params)} />
}
