import { SIGNUP_EMAIL_ID } from '../../lib/anchors'

export type NavLink = {
  label: string
  href: string
}

/** One list drives both the desktop nav bar and the mobile menu. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Marketplace', href: '#marketplace' },
  { label: 'Company', href: '#company' },
]

export const LOGIN_HREF = '#login'
/** Takes the visitor to the signup form in the hero. */
export const TRIAL_HREF = `#${SIGNUP_EMAIL_ID}`
