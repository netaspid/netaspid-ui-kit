import { createPattern } from './patterns/Pattern'
import { HotelRelationView } from './patterns/views/HotelRelation'

export type { HotelRelationProps } from './patterns/views/HotelRelation'

/** Related item / Hotels. */
export const HotelRelation = createPattern(HotelRelationView)
