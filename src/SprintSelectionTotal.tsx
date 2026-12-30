import { createPattern } from './patterns/Pattern'
import { SprintSelectionTotalView } from './patterns/views/SprintSelectionTotal'

export type { SprintSelectionTotalProps } from './patterns/views/SprintSelectionTotal'

/** Selection total / Team resources. */
export const SprintSelectionTotal = createPattern(SprintSelectionTotalView)
