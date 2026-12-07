import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { renderWithApollo } from '../../test/renderWithApollo'

import { Hero } from './Hero'

describe('Hero', () => {
  it('is a region named by its heading', () => {
    renderWithApollo(<Hero />)

    expect(
      screen.getByRole('region', { name: 'A better way to ship web apps' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'A better way to ship web apps',
    )
  })

  it('shows the callout link and the terms link', () => {
    renderWithApollo(<Hero />)

    expect(
      screen.getByRole('link', { name: /we’re hiring.*visit our careers page/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'terms of service' })).toBeInTheDocument()
  })

  it('keeps the decorative illustration out of the accessibility tree', () => {
    renderWithApollo(<Hero />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
