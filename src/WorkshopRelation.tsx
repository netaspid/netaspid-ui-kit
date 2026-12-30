import { createPattern } from './patterns/Pattern'
import { WorkshopRelationView } from './patterns/views/WorkshopRelation'

export type { WorkshopRelationProps } from './patterns/views/WorkshopRelation'

/** Related item / Production. */
export const WorkshopRelation = createPattern(WorkshopRelationView)
