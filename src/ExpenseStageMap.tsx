import { createPattern } from './patterns/Pattern'
import { ExpenseStageMapView } from './patterns/views/ExpenseStageMap'

export type { ExpenseStageMapProps } from './patterns/views/ExpenseStageMap'

/** Transition matrix / Advance reports. */
export const ExpenseStageMap = createPattern(ExpenseStageMapView)
