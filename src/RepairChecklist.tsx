import { createPattern } from './patterns/Pattern'
import { RepairChecklistView } from './patterns/views/RepairChecklist'

export type { RepairChecklistProps } from './patterns/views/RepairChecklist'

/** Completeness check / Repair of machinery. */
export const RepairChecklist = createPattern(RepairChecklistView)
