import { createPattern } from './patterns/Pattern'
import { SolarRelationView } from './patterns/views/SolarRelation'

export type { SolarRelationProps } from './patterns/views/SolarRelation'

/** Related item / Solar power. */
export const SolarRelation = createPattern(SolarRelationView)
