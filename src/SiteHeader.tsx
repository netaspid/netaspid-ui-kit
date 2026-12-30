import { createPattern } from './patterns/Pattern'
import { SiteHeaderView } from './patterns/views/SiteHeader'

export type { SiteHeaderProps } from './patterns/views/SiteHeader'

/** Site cap. */
export const SiteHeader = createPattern(SiteHeaderView)
