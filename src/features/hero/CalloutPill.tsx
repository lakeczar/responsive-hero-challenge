import { ChevronRightIcon } from '../../components/ui/icons/icons'
import { Text } from '../../components/ui/Text/Text'
import { cx } from '../../lib/cx'
import styles from './CalloutPill.module.css'

type CalloutPillProps = {
  /** Short uppercase tag, such as "We're hiring". */
  badge: string
  /** The link text beside the badge. */
  label: string
  href: string
  className?: string
}

/** An announcement link: a highlighted badge, a label and a chevron. */
export function CalloutPill({ badge, label, href, className }: CalloutPillProps) {
  return (
    <a href={href} className={cx(styles.pill, className)}>
      <Text as="span" variant="overline" className={styles.badge}>
        {badge}
      </Text>
      <span className={styles.label}>{label}</span>
      <ChevronRightIcon className={styles.chevron} />
    </a>
  )
}
