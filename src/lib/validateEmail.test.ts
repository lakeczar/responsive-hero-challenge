import { describe, expect, it } from 'vitest'

import { validateEmail } from './validateEmail'

describe('validateEmail', () => {
  it('accepts a plausible address', () => {
    expect(validateEmail('ada@example.com')).toBeNull()
  })

  it('asks for an address when the value is empty', () => {
    expect(validateEmail('')).toBe('Enter your email address.')
  })

  it.each(['ada', 'ada@', 'ada@example', '@example.com', 'ada lovelace@example.com'])(
    'rejects %j',
    (value) => {
      expect(validateEmail(value)).toMatch(/valid email address/)
    },
  )
})
