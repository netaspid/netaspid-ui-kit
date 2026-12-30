import { createPattern } from './patterns/Pattern'
import { SiteFooterView } from './patterns/views/SiteFooter'

export type { SiteFooterProps } from './patterns/views/SiteFooter'

/** Basement of the site. */
export const SiteFooter = createPattern(SiteFooterView)
