import { createPattern } from './patterns/Pattern'
import { EstateRelationView } from './patterns/views/EstateRelation'

export type { EstateRelationProps } from './patterns/views/EstateRelation'

/** Related item / Real estate. */
export const EstateRelation = createPattern(EstateRelationView)
