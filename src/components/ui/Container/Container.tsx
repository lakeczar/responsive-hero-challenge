import type { HTMLAttributes } from 'react'

import { cx } from '../../../lib/cx'
import styles from './Container.module.css'

export type ContainerProps = HTMLAttributes<HTMLDivElement>

/** Centres page content and applies the maximum width. */
export function Container({ className, ...rest }: ContainerProps) {
  return <div className={cx(styles.container, className)} {...rest} />
}
