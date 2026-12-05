import type { HTMLAttributes } from 'react'

import { cx } from '../../../lib/cx'
import styles from './Container.module.css'

export type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** The element to render, so the container can also be the landmark. */
  as?: 'div' | 'header' | 'main' | 'section' | 'nav'
}

export function Container({ as: Element = 'div', className, ...rest }: ContainerProps) {
  return <Element className={cx(styles.container, className)} {...rest} />
}
