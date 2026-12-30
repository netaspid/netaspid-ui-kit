import { createPattern } from './patterns/Pattern'
import { BeforeAfterView } from './patterns/views/BeforeAfter'

export type { BeforeAfterProps } from './patterns/views/BeforeAfter'

/** Comparison of boundaries. */
export const BeforeAfter = createPattern(BeforeAfterView)
