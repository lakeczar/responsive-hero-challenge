import type { FormEvent } from 'react'

import { Button } from '../../components/ui/Button/Button'
import { Link } from '../../components/ui/Link/Link'
import { Text } from '../../components/ui/Text/Text'
import { TextInput } from '../../components/ui/TextInput/TextInput'
import { cx } from '../../lib/cx'
import styles from './SignupForm.module.css'

type SignupFormProps = {
  className?: string
}

export function SignupForm({ className }: SignupFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Submission is wired to the GraphQL mutation in the next milestone.
    event.preventDefault()
  }

  return (
    <form className={cx(styles.form, className)} onSubmit={handleSubmit} noValidate>
      <div className={styles.fields}>
        <TextInput
          className={styles.input}
          label="Email address"
          hideLabel
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Enter your email"
          required
        />
        <Button type="submit" className={styles.submit}>
          Start free trial
        </Button>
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
