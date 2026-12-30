import { createPattern } from './patterns/Pattern'
import { PolicySelectionTotalView } from './patterns/views/PolicySelectionTotal'

export type { PolicySelectionTotalProps } from './patterns/views/PolicySelectionTotal'

/** Selection total / Insurance. */
export const PolicySelectionTotal = createPattern(PolicySelectionTotalView)
