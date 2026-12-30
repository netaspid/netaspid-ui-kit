import { createPattern } from './patterns/Pattern'
import { FleetChecklistView } from './patterns/views/FleetChecklist'

export type { FleetChecklistProps } from './patterns/views/FleetChecklist'

/** Completeness check / Fleet management. */
export const FleetChecklist = createPattern(FleetChecklistView)
