import { createPattern } from './patterns/Pattern'
import { DevRelationView } from './patterns/views/DevRelation'

export type { DevRelationProps } from './patterns/views/DevRelation'

/** Related item / Development of software. */
export const DevRelation = createPattern(DevRelationView)
