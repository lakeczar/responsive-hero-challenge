import illustrationUrl from '../../assets/hero-illustration.svg'
import { Container } from '../../components/ui/Container/Container'
import { Heading, HeadingAccent } from '../../components/ui/Heading/Heading'
import { Text } from '../../components/ui/Text/Text'
import { CalloutPill } from './CalloutPill'
import styles from './Hero.module.css'
import { SignupForm } from './SignupForm'

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.grid}>
          <div className={styles.content}>
            <CalloutPill
              badge="We’re hiring"
              label="Visit our careers page"
              href="#careers"
            />
            <Heading level={1} id="hero-heading" className={styles.heading}>
              A better way to <HeadingAccent>ship web apps</HeadingAccent>
            </Heading>
            <Text variant="lead" className={styles.lead}>
              Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui Lorem
              cupidatat commodo. Elit sunt amet fugiat veniam occaecat fugiat.
            </Text>
            <SignupForm className={styles.form} />
          </div>

          <div className={styles.media}>
            {/* Decorative: the empty alt keeps it out of the accessibility tree. */}
            <img
              className={styles.illustration}
              src={illustrationUrl}
              alt=""
              width={625}
              height={624}
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
