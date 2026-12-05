import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { TextInput } from './TextInput'

describe('TextInput', () => {
  it('is reachable by its label even when the label is visually hidden', async () => {
    render(
      <TextInput
        label="Email address"
        hideLabel
        type="email"
        placeholder="Enter your email"
      />,
    )
    const input = screen.getByLabelText('Email address')

    await userEvent.type(input, 'ada@example.com')

    expect(input).toHaveValue('ada@example.com')
    expect(input).toHaveAttribute('type', 'email')
  })

  it('exposes the invalid state to assistive technology', () => {
    render(<TextInput label="Email address" invalid aria-describedby="email-error" />)

    const input = screen.getByLabelText('Email address')
    expect(input).toBeInvalid()
    expect(input).toHaveAttribute('aria-describedby', 'email-error')
  })

  it('is not marked invalid by default', () => {
    render(<TextInput label="Email address" />)

    expect(screen.getByLabelText('Email address')).not.toHaveAttribute('aria-invalid')
  })
})
