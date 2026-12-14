import { cva, cx } from 'class-variance-authority'
import { ActionDimensionsType } from '@/mapping/dimensionMapping'

export const defaultBackgroundClasses = 'text-white'

// Tailwind 4 removed bg-opacity-*, so the translucent idle state and the opaque
// active/hover state are spelled out per color with the color/opacity modifier
export const BackgroundVariants = {
  variant: {
    ecology:
      'bg-ecology/35 [.active_&]:bg-ecology hover:bg-ecology [.active_&]:hover:text-ecology-light',
    society:
      'bg-society/35 [.active_&]:bg-society hover:bg-society [.active_&]:hover:text-society-light',
    economy:
      'bg-economy/35 [.active_&]:bg-economy hover:bg-economy [.active_&]:hover:text-economy-light',
    mobility:
      'bg-mobility/35 [.active_&]:bg-mobility hover:bg-mobility [.active_&]:hover:text-mobility-light',
  },
}

export const BackgroundStyle = cva('', {
  variants: BackgroundVariants,
})

export const getVariantClass = (variant: ActionDimensionsType): string => {
  return cx(defaultBackgroundClasses, BackgroundVariants.variant[variant])
}
