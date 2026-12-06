// Deliberately loose: something@something.tld with no spaces. Only the mail
// server can say whether an address really exists.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns an error message, or `null` when the value looks like an email. */
export function validateEmail(value: string): string | null {
  if (value === '') return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(value)) {
    return 'Enter a valid email address, like name@example.com.'
  }
  return null
}
