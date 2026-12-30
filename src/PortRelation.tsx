import { createPattern } from './patterns/Pattern'
import { PortRelationView } from './patterns/views/PortRelation'

export type { PortRelationProps } from './patterns/views/PortRelation'

/** Related item / Maritime logistics. */
export const PortRelation = createPattern(PortRelationView)
