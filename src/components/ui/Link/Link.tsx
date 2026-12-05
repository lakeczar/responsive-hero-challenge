import type { ComponentPropsWithRef } from 'react'

import { cx } from '../../../lib/cx'
import styles from './Link.module.css'

type LinkVariant = 'nav' | 'menu' | 'surface' | 'inline'

export type LinkProps = ComponentPropsWithRef<'a'> & {
  /**
   * `nav`: navigation link on the dark background. `menu`: full-width row in
   * the mobile menu. `surface`: emphasised link on a white surface. `inline`:
   * emphasised link inside body copy.
   */
  variant?: LinkVariant
}

export function Link({ variant = 'nav', className, children, ...rest }: LinkProps) {
  return (
    <a className={cx(styles.link, styles[variant], className)} {...rest}>
      {children}
    </a>
  )
}
