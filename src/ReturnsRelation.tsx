import { createPattern } from './patterns/Pattern'
import { ReturnsRelationView } from './patterns/views/ReturnsRelation'

export type { ReturnsRelationProps } from './patterns/views/ReturnsRelation'

/** Related item / Reverse logistics. */
export const ReturnsRelation = createPattern(ReturnsRelationView)
