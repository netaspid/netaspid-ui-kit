import { createPattern } from './patterns/Pattern'
import { BuildRelationView } from './patterns/views/BuildRelation'

export type { BuildRelationProps } from './patterns/views/BuildRelation'

/** Related item / Assembling systems. */
export const BuildRelation = createPattern(BuildRelationView)
