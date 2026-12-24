import type { MetadataRoute } from 'next'
import { LEMA } from '@/data/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VINDEX LEGAL',
    short_name: 'VINDEX LEGAL',
    description: `${LEMA}.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#07090C',
    theme_color: '#07090C',
    lang: 'es-AR',
  }
}