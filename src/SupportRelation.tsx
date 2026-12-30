import { createPattern } from './patterns/Pattern'
import { SupportRelationView } from './patterns/views/SupportRelation'

export type { SupportRelationProps } from './patterns/views/SupportRelation'

/** Related item / Support. */
export const SupportRelation = createPattern(SupportRelationView)
