import { createPattern } from './patterns/Pattern'
import { SalonRelationView } from './patterns/views/SalonRelation'

export type { SalonRelationProps } from './patterns/views/SalonRelation'

/** Related item / Salons and services. */
export const SalonRelation = createPattern(SalonRelationView)
