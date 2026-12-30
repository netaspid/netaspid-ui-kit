import { createPattern } from './patterns/Pattern'
import { CargoRelationView } from './patterns/views/CargoRelation'

export type { CargoRelationProps } from './patterns/views/CargoRelation'

/** Related item / Transportation. */
export const CargoRelation = createPattern(CargoRelationView)
