import { createPattern } from './patterns/Pattern'
import { PrintStageRailView } from './patterns/views/PrintStageRail'

export type { PrintStageRailProps } from './patterns/views/PrintStageRail'

/** Transition / Printing. */
export const PrintStageRail = createPattern(PrintStageRailView)
