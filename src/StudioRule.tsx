import { createPattern } from './patterns/Pattern'
import { StudioRuleView } from './patterns/views/StudioRule'

export type { StudioRuleProps } from './patterns/views/StudioRule'

/** Selection rule / Photo studios. */
export const StudioRule = createPattern(StudioRuleView)
