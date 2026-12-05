import type { ComponentPropsWithRef, ReactNode } from 'react'

import { cx } from '../../../lib/cx'
import styles from './IconButton.module.css'

export type IconButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'aria-label'
> & {
  /** Accessible name. Required because the button has no visible text. */
  label: string
  /** The icon to show. Icons are decorative; `label` names the button. */
  icon: ReactNode
  /** `onDark`: sits on the page background. `onSurface`: sits on a white surface. */
  variant?: 'onDark' | 'onSurface'
}

/** A square, icon-only button with a 40px tap target. */
export function IconButton({
  label,
  icon,
  variant = 'onDark',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(styles.iconButton, styles[variant], className)}
      {...rest}
    >
      {icon}
    </button>
  )
}
