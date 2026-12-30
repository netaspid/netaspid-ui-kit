import { createPattern } from './patterns/Pattern'
import { PrintSelectionTotalView } from './patterns/views/PrintSelectionTotal'

export type { PrintSelectionTotalProps } from './patterns/views/PrintSelectionTotal'

/** Selection total / Printing. */
export const PrintSelectionTotal = createPattern(PrintSelectionTotalView)
