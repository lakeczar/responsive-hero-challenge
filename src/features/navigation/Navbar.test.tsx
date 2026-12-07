import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Navbar } from './Navbar'
import { NAV_LINKS } from './navLinks'

function getTrigger() {
  return screen.getByRole('button', { name: 'Open main menu' })
}

async function openMenu() {
  await userEvent.click(getTrigger())
  return screen.getByRole('dialog', { name: 'Main menu' })
}

describe('Navbar', () => {
  it('lists every navigation link in the main nav', () => {
    render(<Navbar />)

    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const link of NAV_LINKS) {
      expect(within(nav).getByRole('link', { name: link.label })).toHaveAttribute(
        'href',
        link.href,
      )
    }
  })

  it('keeps the menu closed until the trigger is pressed', () => {
    render(<Navbar />)

    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('mobile menu', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('opens as a dialog with the links, call to action and login row', async () => {
    render(<Navbar />)

    const menu = await openMenu()

    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true')
    for (const link of NAV_LINKS) {
      expect(within(menu).getByRole('link', { name: link.label })).toBeInTheDocument()
    }
    expect(
      within(menu).getByRole('link', { name: 'Start free trial' }),
    ).toBeInTheDocument()
    expect(within(menu).getByRole('link', { name: 'Login' })).toBeInTheDocument()
  })

  it('closes from the close button', async () => {
    render(<Navbar />)
    const menu = await openMenu()

    await userEvent.click(within(menu).getByRole('button', { name: 'Close menu' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes when the overlay is clicked', async () => {
    render(<Navbar />)
    const menu = await openMenu()

    // A click on the overlay is dispatched to the dialog element itself.
    await userEvent.click(menu)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('stays open when the panel itself is clicked', async () => {
    render(<Navbar />)
    const menu = await openMenu()

    await userEvent.click(within(menu).getByText('Existing customer?'))

    expect(screen.getByRole('dialog', { name: 'Main menu' })).toBeInTheDocument()
  })

  it('closes after a link is chosen', async () => {
    render(<Navbar />)
    const menu = await openMenu()

    await userEvent.click(within(menu).getByRole('link', { name: 'Features' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('stays in sync when the browser closes the dialog (Escape)', async () => {
    render(<Navbar />)
    const menu = await openMenu()

    // What the browser does on Escape: close the dialog, then fire `close`.
    menu.removeAttribute('open')
    fireEvent(menu, new Event('close'))

    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes when the viewport grows to the desktop layout', async () => {
    let notifyChange: ((event: MediaQueryListEvent) => void) | undefined
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: false,
      media: query,
      addEventListener: (
        _type: string,
        listener: (event: MediaQueryListEvent) => void,
      ) => {
        notifyChange = listener
      },
      removeEventListener: () => undefined,
    }))
    render(<Navbar />)
    await openMenu()

    // What the browser does when the media query starts to match.
    notifyChange?.({ matches: true } as MediaQueryListEvent)

    expect(await screen.findByRole('button', { name: 'Open main menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
