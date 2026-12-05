import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Logo } from './Logo'

describe('Logo', () => {
  it('is an image with a name when given a title', () => {
    render(<Logo title="Workflow" />)

    expect(screen.getByRole('img', { name: 'Workflow' })).toBeInTheDocument()
  })

  it('is hidden from assistive technology when it has no title', () => {
    const { container } = render(<Logo />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})
