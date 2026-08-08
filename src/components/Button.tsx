import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from './Link'
import './Button.css'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  href?: string
  disabled?: boolean
  title?: string
}

export function Button({ children, variant = 'primary', className, ...rest }: ButtonProps) {
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ')

  if ('href' in rest && rest.href) {
    const { href, disabled, title } = rest
    return (
      <Link href={href} disabled={disabled} title={title} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
