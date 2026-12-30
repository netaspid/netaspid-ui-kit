import { createPattern } from './patterns/Pattern'
import { SupplyChecklistView } from './patterns/views/SupplyChecklist'

export type { SupplyChecklistProps } from './patterns/views/SupplyChecklist'

/** Completeness check / Procurement. */
export const SupplyChecklist = createPattern(SupplyChecklistView)
