import { createPattern } from './patterns/Pattern'
import { FleetRelationView } from './patterns/views/FleetRelation'

export type { FleetRelationProps } from './patterns/views/FleetRelation'

/** Related item / Fleet management. */
export const FleetRelation = createPattern(FleetRelationView)
