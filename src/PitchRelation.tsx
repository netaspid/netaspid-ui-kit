import { createPattern } from './patterns/Pattern'
import { PitchRelationView } from './patterns/views/PitchRelation'

export type { PitchRelationProps } from './patterns/views/PitchRelation'

/** Related item / Advertising agency. */
export const PitchRelation = createPattern(PitchRelationView)
