import { createPattern } from './patterns/Pattern'
import { AnchorLinksView } from './patterns/views/AnchorLinks'

export type { AnchorLinksProps } from './patterns/views/AnchorLinks'

/** Anchor references. */
export const AnchorLinks = createPattern(AnchorLinksView)
