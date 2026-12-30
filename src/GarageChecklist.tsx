import { createPattern } from './patterns/Pattern'
import { GarageChecklistView } from './patterns/views/GarageChecklist'

export type { GarageChecklistProps } from './patterns/views/GarageChecklist'

/** Completeness check / Autoservice. */
export const GarageChecklist = createPattern(GarageChecklistView)
