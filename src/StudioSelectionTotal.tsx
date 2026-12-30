import { createPattern } from './patterns/Pattern'
import { StudioSelectionTotalView } from './patterns/views/StudioSelectionTotal'

export type { StudioSelectionTotalProps } from './patterns/views/StudioSelectionTotal'

/** Selection total / Photo studios. */
export const StudioSelectionTotal = createPattern(StudioSelectionTotalView)
