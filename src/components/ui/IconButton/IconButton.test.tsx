import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { MenuIcon } from '../icons/icons'
import { IconButton } from './IconButton'

describe('IconButton', () => {
  it('takes its accessible name from the label, not the icon', () => {
    render(<IconButton label="Open main menu" icon={<MenuIcon />} />)

    expect(screen.getByRole('button', { name: 'Open main menu' })).toBeInTheDocument()
  })

  it('passes through ARIA state and click handlers', async () => {
    const onClick = vi.fn()
    render(
      <IconButton
        label="Open main menu"
        icon={<MenuIcon />}
        aria-expanded={false}
        onClick={onClick}
      />,
    )
    const button = screen.getByRole('button', { name: 'Open main menu' })

    await userEvent.click(button)

    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(onClick).toHaveBeenCalledOnce()
  })
})
