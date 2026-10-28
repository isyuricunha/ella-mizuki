import { ArrowRight, ArrowUpRight, Menu, X, type LucideIcon } from 'lucide-react'

const ICONS = {
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  menu: Menu,
  x: X,
} satisfies Record<string, LucideIcon>

type IconName = keyof typeof ICONS

const SIZES = { sm: '1em', md: '1.25em', lg: '1.5em' } as const

interface IconProps {
  name: IconName
  size?: keyof typeof SIZES
  label?: string
  className?: string
}

export function Icon({ name, size = 'md', label, className }: IconProps) {
  const Cmp = ICONS[name]
  const common = {
    style: { width: SIZES[size], height: SIZES[size] },
    className: 'icon',
    'aria-hidden': label ? undefined : true,
  }

  if (label) {
    return (
      <span
        {...common}
        className={common.className + (className ? ` ${className}` : '')}
        role="img"
        aria-label={label}
      >
        <Cmp />
      </span>
    )
  }

  return (
    <span {...common} className={common.className + (className ? ` ${className}` : '')}>
      <Cmp />
    </span>
  )
}
