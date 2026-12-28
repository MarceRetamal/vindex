import { AreasPreview } from '@/components/sections/home/AreasPreview'
import { Authority } from '@/components/sections/home/Authority'
import { FinalCta } from '@/components/sections/home/FinalCta'
import { FrequentSituations } from '@/components/sections/home/FrequentSituations'
import { Hero } from '@/components/sections/home/Hero'
import { ServiceEvaluator } from '@/components/sections/home/ServiceEvaluator'
import { TipsPreview } from '@/components/sections/home/TipsPreview'
import { buildMetadata } from '@/lib/metadata'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'Abogados en La Plata | VINDEX LEGAL',
    description:
      'Estudio jurídico en La Plata: familia, accidentes de tránsito, laboral, ART, amparos de salud y sucesiones. Consultas en La Plata y Provincia de Buenos Aires.',
  }),
  title: {
    absolute: 'Abogados en La Plata | VINDEX LEGAL',
  },
}

// Home: entrada rápida por situación, áreas, tips y contacto. Los bloques
// anteriores (Positioning, System, Differential, ClientProfile) se borraron
// el 16/10/2026; si hacen falta, están en el historial de git.
export default function HomePage() {
  return (
    <>
      <Hero />
      <FrequentSituations />
      <AreasPreview />
      <Authority />
      <ServiceEvaluator />
      <TipsPreview />
      <FinalCta />
    </>
  )
}
