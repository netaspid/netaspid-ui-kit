import { createPattern } from './patterns/Pattern'
import { QuickLinksView } from './patterns/views/QuickLinks'

export type { QuickLinksProps } from './patterns/views/QuickLinks'

/** Quick links. */
export const QuickLinks = createPattern(QuickLinksView)
