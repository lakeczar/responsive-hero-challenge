import type { HTMLAttributes } from 'react'

import { cx } from '../../../lib/cx'
import styles from './Heading.module.css'

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /**
   * Semantic level (h1 to h6). Chosen for the document outline, independently
   * of how large the heading looks.
   */
  level: HeadingLevel
  /** Visual size. */
  size?: 'display'
}

export function Heading({ level, size = 'display', className, ...rest }: HeadingProps) {
  const Element = `h${level}` as const

  return <Element className={cx(styles.heading, styles[size], className)} {...rest} />
}

/** Highlights part of a heading in the accent colour, on its own line. */
export function HeadingAccent({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx(styles.accent, className)} {...rest} />
}
