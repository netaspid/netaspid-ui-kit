import { createPattern } from './patterns/Pattern'
import { ReturnsSelectionTotalView } from './patterns/views/ReturnsSelectionTotal'

export type { ReturnsSelectionTotalProps } from './patterns/views/ReturnsSelectionTotal'

/** Selection total / Reverse logistics. */
export const ReturnsSelectionTotal = createPattern(ReturnsSelectionTotalView)
