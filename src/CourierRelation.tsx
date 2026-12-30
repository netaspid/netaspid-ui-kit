import { createPattern } from './patterns/Pattern'
import { CourierRelationView } from './patterns/views/CourierRelation'

export type { CourierRelationProps } from './patterns/views/CourierRelation'

/** Related item / Courier delivery. */
export const CourierRelation = createPattern(CourierRelationView)
