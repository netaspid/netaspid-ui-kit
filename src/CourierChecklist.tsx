import { createPattern } from './patterns/Pattern'
import { CourierChecklistView } from './patterns/views/CourierChecklist'

export type { CourierChecklistProps } from './patterns/views/CourierChecklist'

/** Completeness check / Courier delivery. */
export const CourierChecklist = createPattern(CourierChecklistView)
