import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'

import { ButtonLink } from '../../components/ui/Button/Button'
import { IconButton } from '../../components/ui/IconButton/IconButton'
import { CloseIcon } from '../../components/ui/icons/icons'
import { Link } from '../../components/ui/Link/Link'
import { Logo } from '../../components/ui/Logo/Logo'
import { Text } from '../../components/ui/Text/Text'
import styles from './MobileMenu.module.css'
import type { NavLink } from './navLinks'
import { LOGIN_HREF, TRIAL_HREF } from './navLinks'

/** Must match the breakpoint where the nav bar shows its links inline. */
const DESKTOP_NAV_QUERY = '(min-width: 834px)'

type MobileMenuProps = {
  open: boolean
  /** Called for every way of closing: close button, overlay, Escape, a link. */
  onClose: () => void
  links: readonly NavLink[]
}

export function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // `open` is the source of truth; the dialog element is synced to it.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // The trigger is hidden once the nav bar shows its links, so close the
  // menu if the viewport grows past that point (resize or rotation).
  useEffect(() => {
    if (!open) return

    const desktopNav = window.matchMedia(DESKTOP_NAV_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose()
    }

    desktopNav.addEventListener('change', handleChange)
    return () => desktopNav.removeEventListener('change', handleChange)
  }, [open, onClose])

  // A click on the overlay (::backdrop) or the gutter around the panel is
  // reported with the dialog itself as its target.
  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    // The dialog's click handler is a pointer shortcut for "close"; keyboard
    // users have Escape and the close button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Main menu"
      // Fires after Escape and after dialog.close(), keeping state in sync.
      onClose={onClose}
      onClick={handleDialogClick}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <Logo className={styles.logo} />
          <IconButton
            className={styles.close}
            label="Close menu"
            icon={<CloseIcon />}
            variant="onSurface"
            onClick={onClose}
          />
        </div>

        <nav aria-label="Mobile">
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <Link variant="menu" href={link.href} onClick={onClose}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.cta}>
          <ButtonLink variant="strong" fullWidth href={TRIAL_HREF} onClick={onClose}>
            Start free trial
          </ButtonLink>
        </div>

        <Text className={styles.login}>
          Existing customer?{' '}
          <Link variant="surface" href={LOGIN_HREF} onClick={onClose}>
            Login
          </Link>
        </Text>
      </div>
    </dialog>
  )
}
