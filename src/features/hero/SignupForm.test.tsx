import type { MockLink } from '@apollo/client/testing'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { renderWithApollo } from '../../test/renderWithApollo'
import { CREATE_USER } from './createUser'
import { SignupForm } from './SignupForm'

const request = {
  query: CREATE_USER,
  variables: { input: { name: 'ada', username: 'ada', email: 'ada@example.com' } },
}

const success: MockLink.MockedResponse = {
  request,
  result: {
    data: { createUser: { __typename: 'User', id: '11', email: 'ada@example.com' } },
  },
}

function getEmailField() {
  return screen.getByRole('textbox', { name: 'Email address' })
}

function getSubmitButton() {
  return screen.getByRole('button', { name: 'Start free trial' })
}

describe('SignupForm', () => {
  it('creates a user from the email and confirms it', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />, [success])

    await user.type(getEmailField(), '  ada@example.com ')
    await user.click(getSubmitButton())

    expect(
      await screen.findByText('Thanks! Your free trial for ada@example.com has started.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toContainElement(screen.getByText(/has started/))
    expect(getEmailField()).toHaveValue('')
  })

  it('submits when Enter is pressed in the field', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />, [success])

    await user.type(getEmailField(), 'ada@example.com{Enter}')

    expect(await screen.findByText(/your free trial .* has started/i)).toBeInTheDocument()
  })

  it('marks the button busy while the request is in flight', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />, [{ ...success, delay: 50 }])

    await user.type(getEmailField(), 'ada@example.com')
    await user.click(getSubmitButton())

    expect(getSubmitButton()).toHaveAttribute('aria-busy', 'true')
    expect(getSubmitButton()).toHaveAttribute('aria-disabled', 'true')

    await screen.findByText(/has started/i)
    expect(getSubmitButton()).not.toHaveAttribute('aria-busy')
  })

  it('asks for an email when the field is empty and sends nothing', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />)

    await user.click(getSubmitButton())

    const field = getEmailField()
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleDescription('Enter your email address.')
    expect(field).toHaveFocus()
  })

  it('rejects a malformed email and clears the error on the next edit', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />)

    await user.type(getEmailField(), 'ada@example')
    await user.click(getSubmitButton())

    expect(getEmailField()).toHaveAccessibleDescription(/enter a valid email address/i)

    await user.type(getEmailField(), '.com')

    expect(getEmailField()).toHaveAccessibleDescription('')
    expect(getEmailField()).toBeValid()
  })

  it('reports a network failure, keeps the email and succeeds on a retry', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />, [
      { request, error: new Error('Failed to fetch') },
      success,
    ])

    await user.type(getEmailField(), 'ada@example.com')
    await user.click(getSubmitButton())

    expect(await screen.findByText(/couldn’t start your trial/i)).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(/couldn’t start your trial/i)
    expect(getEmailField()).toHaveValue('ada@example.com')

    await user.click(getSubmitButton())

    expect(await screen.findByText(/has started/i)).toBeInTheDocument()
    expect(screen.queryByText(/couldn’t start your trial/i)).not.toBeInTheDocument()
  })

  it('locks the field while the request is in flight', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />, [{ ...success, delay: 300 }])

    await user.type(getEmailField(), 'ada@example.com')
    await user.click(getSubmitButton())

    expect(getEmailField()).toHaveAttribute('readonly')

    await user.type(getEmailField(), 'x')

    expect(getEmailField()).toHaveValue('ada@example.com')
    expect(await screen.findByText(/ada@example.com has started/i)).toBeInTheDocument()
  })

  it('reports an error returned in the GraphQL response', async () => {
    const user = userEvent.setup()
    renderWithApollo(<SignupForm />, [
      { request, result: { errors: [{ message: 'Email already registered' }] } },
    ])

    await user.type(getEmailField(), 'ada@example.com')
    await user.click(getSubmitButton())

    expect(await screen.findByText(/couldn’t start your trial/i)).toBeInTheDocument()
  })
})
