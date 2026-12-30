import { createPattern } from './patterns/Pattern'
import { ParkingRelationView } from './patterns/views/ParkingRelation'

export type { ParkingRelationProps } from './patterns/views/ParkingRelation'

/** Related item / Parking. */
export const ParkingRelation = createPattern(ParkingRelationView)
