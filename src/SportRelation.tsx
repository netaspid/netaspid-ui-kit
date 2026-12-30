import { createPattern } from './patterns/Pattern'
import { SportRelationView } from './patterns/views/SportRelation'

export type { SportRelationProps } from './patterns/views/SportRelation'

/** Related item / Sports clubs. */
export const SportRelation = createPattern(SportRelationView)
