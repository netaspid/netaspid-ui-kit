import { createPattern } from './patterns/Pattern'
import { OnboardRelationView } from './patterns/views/OnboardRelation'

export type { OnboardRelationProps } from './patterns/views/OnboardRelation'

/** Related item / Staff adaptation. */
export const OnboardRelation = createPattern(OnboardRelationView)
