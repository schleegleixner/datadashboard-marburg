import { cva } from 'class-variance-authority'

export const BackgroundVariants = {
  variant: {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    live: 'bg-primary',
    ecology: 'bg-ecology',
    society: 'bg-society',
    economy: 'bg-economy',
    mobility: 'bg-mobility',
    inverse: 'bg-white',
    dark: 'bg-black',
    blue: 'bg-primary-medium',
    green: 'bg-green',
    white: 'bg-white',
    inherit: 'bg-inherit',
    light: 'bg-gray-300',
    brown: 'bg-brown',
    'green-dark': 'bg-green-dark',
    pink: 'bg-pink',
    black: 'bg-black',
    neutral: 'bg-neutral-500',
    yellow: 'bg-yellow',
  },
}

export const BackgroundLightVariants = {
  variant: {
    primary: 'bg-primary-light',
    secondary: 'bg-secondary-light',
    live: 'bg-primary-light',
    ecology: 'bg-ecology-light',
    society: 'bg-society-light',
    economy: 'bg-economy-light',
    mobility: 'bg-mobility-light',
    inverse: 'bg-white',
    dark: 'bg-black',
    blue: 'bg-primary-light',
    green: 'bg-green-light',
    white: 'bg-white',
    inherit: 'bg-inherit',
    light: 'bg-gray-100',
    brown: 'bg-brown-light',
    'green-dark': 'bg-green',
    pink: 'bg-pink-light',
    black: 'bg-neutral-500',
    neutral: 'bg-neutral-100',
    yellow: 'bg-yellow-light',
  },
}

// Tailwind 4 removed bg-opacity-*, translucent backgrounds use the color/opacity modifier instead
export const BackgroundTranslucentVariants = {
  variant: {
    primary: 'bg-primary/20',
    secondary: 'bg-secondary/20',
    live: 'bg-primary/20',
    ecology: 'bg-ecology/20',
    society: 'bg-society/20',
    economy: 'bg-economy/20',
    mobility: 'bg-mobility/20',
    inverse: 'bg-white/20',
    dark: 'bg-black/20',
    blue: 'bg-primary-medium/20',
    green: 'bg-green/20',
    white: 'bg-white/20',
    inherit: 'bg-inherit',
    light: 'bg-gray-300/20',
    brown: 'bg-brown/20',
    'green-dark': 'bg-green-dark/20',
    pink: 'bg-pink/20',
    black: 'bg-black/20',
    neutral: 'bg-neutral-500/20',
    yellow: 'bg-yellow/20',
  },
} as const

export const BackgroundOverlayVariants = {
  variant: {
    primary: 'bg-primary/90',
    secondary: 'bg-secondary/90',
    live: 'bg-primary/90',
    ecology: 'bg-ecology/90',
    society: 'bg-society/90',
    economy: 'bg-economy/90',
    mobility: 'bg-mobility/90',
    inverse: 'bg-white/90',
    dark: 'bg-black/90',
    blue: 'bg-primary-medium/90',
    green: 'bg-green/90',
    white: 'bg-white/90',
    inherit: 'bg-inherit',
    light: 'bg-gray-300/90',
    brown: 'bg-brown/90',
    'green-dark': 'bg-green-dark/90',
    pink: 'bg-pink/90',
    black: 'bg-black/90',
    neutral: 'bg-neutral-500/90',
    yellow: 'bg-yellow/90',
  },
} as const

export type BackgroundVariant = keyof typeof BackgroundVariants.variant

export const BackgroundDefaultVariants: { variant: BackgroundVariant } = {
  variant: 'primary',
}

export const getVariantClass = (
  variant: BackgroundVariant,
  light: boolean = false,
): string => {
  return light
    ? BackgroundLightVariants.variant[variant]
    : BackgroundVariants.variant[variant]
}

export const BackgroundStyle = cva('', {
  variants: BackgroundVariants,
  defaultVariants: BackgroundDefaultVariants,
})

export const BackgroundLightStyle = cva('', {
  variants: BackgroundLightVariants,
  defaultVariants: BackgroundDefaultVariants,
})

export const BackgroundTranslucentStyle = cva('', {
  variants: BackgroundTranslucentVariants,
  defaultVariants: BackgroundDefaultVariants,
})
