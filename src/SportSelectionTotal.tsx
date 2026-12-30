import { createPattern } from './patterns/Pattern'
import { SportSelectionTotalView } from './patterns/views/SportSelectionTotal'

export type { SportSelectionTotalProps } from './patterns/views/SportSelectionTotal'

/** Selection total / Sports clubs. */
export const SportSelectionTotal = createPattern(SportSelectionTotalView)
