import { createPattern } from './patterns/Pattern'
import { WorkshopChangesView } from './patterns/views/WorkshopChanges'

export type { WorkshopChangesProps } from './patterns/views/WorkshopChanges'

/** Change preview / Production. */
export const WorkshopChanges = createPattern(WorkshopChangesView)
