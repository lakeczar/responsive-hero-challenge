import styles from './App.module.css'
import { Button, ButtonLink } from './components/ui/Button/Button'
import { Container } from './components/ui/Container/Container'
import { Heading, HeadingAccent } from './components/ui/Heading/Heading'
import { IconButton } from './components/ui/IconButton/IconButton'
import { ChevronRightIcon, CloseIcon, MenuIcon } from './components/ui/icons/icons'
import { Link } from './components/ui/Link/Link'
import { Logo } from './components/ui/Logo/Logo'
import { Text } from './components/ui/Text/Text'
import { TextInput } from './components/ui/TextInput/TextInput'

/*
 * Temporary component gallery. It exists so the base components and their
 * hover and focus states can be reviewed in isolation; the next milestone
 * replaces it with the real page.
 */
export function App() {
  return (
    <Container as="main" className={styles.gallery}>
      <Heading level={1}>
        A better way to <HeadingAccent>ship web apps</HeadingAccent>
      </Heading>

      <section className={styles.row} aria-label="Brand and icons">
        <Logo title="Workflow" className={styles.logo} />
        <ChevronRightIcon />
        <IconButton label="Open main menu" icon={<MenuIcon />} />
      </section>

      <section className={styles.row} aria-label="Text styles">
        <Text variant="lead">
          Lead: Anim aute id magna aliqua ad ad non deserunt sunt.
        </Text>
        <Text>Body: Anim aute id magna aliqua ad ad non deserunt sunt.</Text>
        <Text variant="small">
          Small: By providing your email, you agree to our{' '}
          <Link variant="inline" href="#terms">
            terms of service
          </Link>
          .
        </Text>
        <Text variant="overline">We&rsquo;re hiring</Text>
      </section>

      <section className={styles.row} aria-label="Navigation on dark">
        <Link href="#product">Product</Link>
        <Link href="#login">Log in</Link>
        <ButtonLink variant="neutral" size="md" href="#trial">
          Start free trial
        </ButtonLink>
      </section>

      <section className={styles.row} aria-label="Form controls">
        <TextInput
          label="Email address"
          hideLabel
          type="email"
          placeholder="Enter your email"
          className={styles.input}
        />
        <Button>Start free trial</Button>
        <Button isLoading>Start free trial</Button>
      </section>

      <section className={styles.surface} aria-label="Controls on a white surface">
        <IconButton label="Close menu" icon={<CloseIcon />} variant="onSurface" />
        <Link variant="menu" href="#product">
          Product
        </Link>
        <ButtonLink variant="strong" fullWidth href="#trial">
          Start free trial
        </ButtonLink>
        <Text variant="body" className={styles.surfaceText}>
          Existing customer?{' '}
          <Link variant="accent" href="#login">
            Login
          </Link>
        </Text>
      </section>
    </Container>
  )
}
