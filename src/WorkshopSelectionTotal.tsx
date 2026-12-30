import { createPattern } from './patterns/Pattern'
import { WorkshopSelectionTotalView } from './patterns/views/WorkshopSelectionTotal'

export type { WorkshopSelectionTotalProps } from './patterns/views/WorkshopSelectionTotal'

/** Selection total / Production. */
export const WorkshopSelectionTotal = createPattern(WorkshopSelectionTotalView)
