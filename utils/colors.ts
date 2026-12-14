import tailwindConfig from '@/tailwind.config.js'

type ColorShades = Record<string, string>

// Tailwind 4 dropped resolveConfig, so we read the custom palette straight from the config
const colors = (tailwindConfig.theme?.extend?.colors ?? {}) as Record<
  string,
  ColorShades
>

// Variants that resolve to Tailwind's built-in palette (see BackgroundVariants) instead of a custom color.
// Without them the lookup below falls back to primary, so black or gray series render dark blue.
const builtInVariants: Record<string, string> = {
  black: '#000000',
  dark: '#000000',
  neutral: '#737373', // Tailwind neutral-500
  'green-dark': colors.green?.dark,
}

export function getThemeColor(
  variant: string = 'primary',
  shade: string = 'DEFAULT',
): string {
  return (
    colors[variant]?.[shade] ||
    builtInVariants[variant] ||
    colors.primary.DEFAULT
  )
}
