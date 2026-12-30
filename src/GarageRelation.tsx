import { createPattern } from './patterns/Pattern'
import { GarageRelationView } from './patterns/views/GarageRelation'

export type { GarageRelationProps } from './patterns/views/GarageRelation'

/** Related item / Autoservice. */
export const GarageRelation = createPattern(GarageRelationView)
