import { createPattern } from './patterns/Pattern'
import { PitchRuleView } from './patterns/views/PitchRule'

export type { PitchRuleProps } from './patterns/views/PitchRule'

/** Selection rule / Advertising agency. */
export const PitchRule = createPattern(PitchRuleView)
