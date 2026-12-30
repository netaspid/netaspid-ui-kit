import { createPattern } from './patterns/Pattern'
import { FulfillChecklistView } from './patterns/views/FulfillChecklist'

export type { FulfillChecklistProps } from './patterns/views/FulfillChecklist'

/** Completeness check / Warehouse and equipment. */
export const FulfillChecklist = createPattern(FulfillChecklistView)
