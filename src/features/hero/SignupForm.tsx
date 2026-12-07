import { useMutation } from '@apollo/client/react'
import { useId, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

import { Button } from '../../components/ui/Button/Button'
import { Link } from '../../components/ui/Link/Link'
import { Text } from '../../components/ui/Text/Text'
import { TextInput } from '../../components/ui/TextInput/TextInput'
import { SIGNUP_EMAIL_ID } from '../../lib/anchors'
import { cx } from '../../lib/cx'
import { validateEmail } from '../../lib/validateEmail'
import { CREATE_USER, toCreateUserInput } from './createUser'
import styles from './SignupForm.module.css'

type SignupFormProps = {
  className?: string
}

const REQUEST_FAILED_MESSAGE = 'We couldn’t start your trial. Please try again.'

export function SignupForm({ className }: SignupFormProps) {
  const [email, setEmail] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const [createUser, { data, error, loading, reset }] = useMutation(CREATE_USER)
  const inputRef = useRef<HTMLInputElement>(null)
  const messageId = useId()

  const successMessage = data
    ? `Thanks! Your free trial for ${data.createUser.email} has started.`
    : null

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    // Stale feedback should not sit next to a value it no longer describes.
    setValidationError(null)
    if (data || error) reset()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Pressing Enter in the field submits the form without clicking the button.
    if (loading) return

    const trimmedEmail = email.trim()
    const invalidReason = validateEmail(trimmedEmail)
    if (invalidReason) {
      reset()
      setValidationError(invalidReason)
      inputRef.current?.focus()
      return
    }

    createUser({ variables: { input: toCreateUserInput(trimmedEmail) } }).then(
      () => setEmail(''),
      () => {
        // The hook's `error` state drives the message; nothing else to do.
      },
    )
  }

  return (
    <form className={cx(styles.form, className)} onSubmit={handleSubmit} noValidate>
      <div className={styles.fields}>
        <TextInput
          ref={inputRef}
          id={SIGNUP_EMAIL_ID}
          className={styles.input}
          label="Email address"
          hideLabel
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={handleChange}
          // The confirmation names the submitted address, so it must not change mid-request.
          readOnly={loading}
          invalid={validationError !== null}
          aria-describedby={validationError ? messageId : undefined}
        />
        <Button type="submit" className={styles.submit} isLoading={loading}>
          Start free trial
        </Button>
      </div>

      {/* Read with the field, which takes focus, so it needs no live region. */}
      {validationError && (
        <Text variant="small" id={messageId} className={cx(styles.message, styles.error)}>
          {validationError}
        </Text>
      )}

      {/* Always in the DOM so screen readers announce text that appears in it. */}
      <div role="status">
        {error && (
          <Text variant="small" className={cx(styles.message, styles.error)}>
            {REQUEST_FAILED_MESSAGE}
          </Text>
        )}
        {successMessage && (
          <Text variant="small" className={styles.message}>
            {successMessage}
          </Text>
        )}
      </div>

      <Text variant="small" className={styles.help}>
        Start your free 14-day trial, no credit card necessary. By providing your email,
        you agree to our{' '}
        <Link variant="inline" href="#terms">
          terms of service
        </Link>
        .
      </Text>
    </form>
  )
}
