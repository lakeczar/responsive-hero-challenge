import { useId } from 'react'
import type { ComponentPropsWithRef } from 'react'

import { cx } from '../../../lib/cx'
import styles from './TextInput.module.css'

export type TextInputProps = Omit<ComponentPropsWithRef<'input'>, 'aria-invalid'> & {
  /** Always required. A placeholder is not a label: it disappears on input. */
  label: string
  /** Keeps the label for assistive technology but hides it visually. */
  hideLabel?: boolean
  /** Marks the field as invalid, visually and for assistive technology. */
  invalid?: boolean
}

/**
 * A labelled single-line input. Error text is rendered by the form, which
 * links it with `aria-describedby`, so the form controls where messages sit.
 */
export function TextInput({
  label,
  hideLabel = false,
  invalid = false,
  id,
  type = 'text',
  className,
  ...rest
}: TextInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={inputId} className={hideLabel ? 'visually-hidden' : styles.label}>
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        className={styles.input}
        aria-invalid={invalid || undefined}
        {...rest}
      />
    </div>
  )
}
