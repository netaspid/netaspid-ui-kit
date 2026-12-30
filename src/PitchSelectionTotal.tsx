import { createPattern } from './patterns/Pattern'
import { PitchSelectionTotalView } from './patterns/views/PitchSelectionTotal'

export type { PitchSelectionTotalProps } from './patterns/views/PitchSelectionTotal'

/** Selection total / Advertising agency. */
export const PitchSelectionTotal = createPattern(PitchSelectionTotalView)
