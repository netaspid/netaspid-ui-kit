import { createPattern } from './patterns/Pattern'
import { BuildSelectionTotalView } from './patterns/views/BuildSelectionTotal'

export type { BuildSelectionTotalProps } from './patterns/views/BuildSelectionTotal'

/** Selection total / Assembling systems. */
export const BuildSelectionTotal = createPattern(BuildSelectionTotalView)
