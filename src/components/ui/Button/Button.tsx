import type { ComponentPropsWithRef, MouseEvent } from 'react'

import { cx } from '../../../lib/cx'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'strong' | 'neutral'
type ButtonSize = 'md' | 'lg'

type ButtonStyleProps = {
  /** `primary`: main call to action. `strong`: call to action on a light surface. `neutral`: secondary. */
  variant?: ButtonVariant
  /** `md`: 42px, for the nav bar. `lg`: 48px, matches the text input height. */
  size?: ButtonSize
  fullWidth?: boolean
}

function buttonClassName(
  { variant = 'primary', size = 'lg', fullWidth = false }: ButtonStyleProps,
  className?: string,
) {
  return cx(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  )
}

export type ButtonProps = ButtonStyleProps &
  ComponentPropsWithRef<'button'> & {
    /**
     * Marks the button busy and ignores clicks while a request is in flight.
     * The button stays focusable (it is `aria-disabled`, not `disabled`) so
     * keyboard and screen reader users do not lose their place. The design
     * has no loading state, so the only visual change is the dimmed
     * disabled look.
     */
    isLoading?: boolean
  }

export function Button({
  variant,
  size,
  fullWidth,
  isLoading = false,
  type = 'button',
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (isLoading) {
      // Also stops a submit button from submitting its form.
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth }, className)}
      aria-disabled={isLoading || undefined}
      aria-busy={isLoading || undefined}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  )
}

export type ButtonLinkProps = ButtonStyleProps & ComponentPropsWithRef<'a'>

/** A link that looks like a button. Use it when the action is navigation. */
export function ButtonLink({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={buttonClassName({ variant, size, fullWidth }, className)} {...rest}>
      {children}
    </a>
  )
}
