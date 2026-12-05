import { useCallback, useState } from 'react'

import { ButtonLink } from '../../components/ui/Button/Button'
import { Container } from '../../components/ui/Container/Container'
import { IconButton } from '../../components/ui/IconButton/IconButton'
import { MenuIcon } from '../../components/ui/icons/icons'
import { Link } from '../../components/ui/Link/Link'
import { Logo } from '../../components/ui/Logo/Logo'
import { MobileMenu } from './MobileMenu'
import styles from './Navbar.module.css'
import { LOGIN_HREF, NAV_LINKS, TRIAL_HREF } from './navLinks'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Stable identity: MobileMenu subscribes to viewport changes with it.
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <header>
      <Container>
        <div className={styles.bar}>
          <nav aria-label="Main" className={styles.nav}>
            <a href="#top" aria-label="Home" className={styles.logoLink}>
              <Logo className={styles.logo} />
            </a>
            <ul className={styles.links}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Link href={LOGIN_HREF}>Log in</Link>
            <ButtonLink variant="neutral" size="md" href={TRIAL_HREF}>
              Start free trial
            </ButtonLink>
          </div>

          <IconButton
            className={styles.menuTrigger}
            label="Open main menu"
            icon={<MenuIcon />}
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
          />
        </div>
      </Container>

      <MobileMenu open={isMenuOpen} onClose={closeMenu} links={NAV_LINKS} />
    </header>
  )
}
