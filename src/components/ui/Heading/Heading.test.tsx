import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Heading, HeadingAccent } from './Heading'

describe('Heading', () => {
  it('renders the requested semantic level', () => {
    render(<Heading level={2}>Pricing</Heading>)

    expect(screen.getByRole('heading', { level: 2, name: 'Pricing' })).toBeInTheDocument()
  })

  it('keeps accent text inside the same heading', () => {
    render(
      <Heading level={1}>
        A better way to <HeadingAccent>ship web apps</HeadingAccent>
      </Heading>,
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'A better way to ship web apps' }),
    ).toBeInTheDocument()
  })
})
