import { createPattern } from './patterns/Pattern'
import { RentalRelationView } from './patterns/views/RentalRelation'

export type { RentalRelationProps } from './patterns/views/RentalRelation'

/** Related item / Rental of equipment. */
export const RentalRelation = createPattern(RentalRelationView)
