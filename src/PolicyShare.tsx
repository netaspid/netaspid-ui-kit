import { createPattern } from './patterns/Pattern'
import { PolicyShareView } from './patterns/views/PolicyShare'

export type { PolicyShareProps } from './patterns/views/PolicyShare'

/** Metric breakdown / Insurance. */
export const PolicyShare = createPattern(PolicyShareView)
