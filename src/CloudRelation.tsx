import { createPattern } from './patterns/Pattern'
import { CloudRelationView } from './patterns/views/CloudRelation'

export type { CloudRelationProps } from './patterns/views/CloudRelation'

/** Related item / Cloud resources. */
export const CloudRelation = createPattern(CloudRelationView)
