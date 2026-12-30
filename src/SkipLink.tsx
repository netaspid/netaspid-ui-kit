import { createPattern } from './patterns/Pattern'
import { SkipLinkView } from './patterns/views/SkipLink'

export type { SkipLinkProps } from './patterns/views/SkipLink'

/** Navigation pass. */
export const SkipLink = createPattern(SkipLinkView)
