import { createPattern } from './patterns/Pattern'
import { GrantSelectionTotalView } from './patterns/views/GrantSelectionTotal'

export type { GrantSelectionTotalProps } from './patterns/views/GrantSelectionTotal'

/** Selection total / Grants. */
export const GrantSelectionTotal = createPattern(GrantSelectionTotalView)
