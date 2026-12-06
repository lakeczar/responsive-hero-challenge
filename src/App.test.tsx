import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { App } from './App'
import { renderWithApollo } from './test/renderWithApollo'

describe('App', () => {
  it('renders the header, main navigation and the hero inside main', () => {
    renderWithApollo(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { level: 1, name: /a better way to ship web apps/i }),
    )
  })
})
