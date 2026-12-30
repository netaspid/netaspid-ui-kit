import { createPattern } from './patterns/Pattern'
import { DesignRelationView } from './patterns/views/DesignRelation'

export type { DesignRelationProps } from './patterns/views/DesignRelation'

/** Related item / Designing. */
export const DesignRelation = createPattern(DesignRelationView)
