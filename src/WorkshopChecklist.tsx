import { createPattern } from './patterns/Pattern'
import { WorkshopChecklistView } from './patterns/views/WorkshopChecklist'

export type { WorkshopChecklistProps } from './patterns/views/WorkshopChecklist'

/** Completeness check / Production. */
export const WorkshopChecklist = createPattern(WorkshopChecklistView)
