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
export const TRIAL_HREF = '#start-free-trial'
