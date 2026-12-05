import type { HTMLAttributes } from 'react'

import { cx } from '../../../lib/cx'
import styles from './Text.module.css'

type TextVariant = 'lead' | 'body' | 'small' | 'overline'

export type TextProps = HTMLAttributes<HTMLElement> & {
  /** Visual style. It does not change the element; use `as` for that. */
  variant?: TextVariant
  /** The element to render. Defaults to a paragraph. */
  as?: 'p' | 'span' | 'div'
}

/** Body typography. Colour is inherited so the parent decides it. */
export function Text({
  variant = 'body',
  as: Element = 'p',
  className,
  ...rest
}: TextProps) {
  return <Element className={cx(styles.text, styles[variant], className)} {...rest} />
}
