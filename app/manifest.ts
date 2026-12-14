import type { MetadataRoute } from 'next'
import { createManifest } from '@schleegleixner/react-statamic-api'

export default function manifest(): MetadataRoute.Manifest {
  return createManifest({
    name: 'Marburg in Zahlen',
    short_name: 'MiZ',
    description: 'Daten-Dashboard der Universitätsstadt Marburg',
    theme_color: '#173356',
    background_color: '#ffffff',
  })
}
