import { createPattern } from './patterns/Pattern'
import { BuildRuleView } from './patterns/views/BuildRule'

export type { BuildRuleProps } from './patterns/views/BuildRule'

/** Selection rule / Assembling systems. */
export const BuildRule = createPattern(BuildRuleView)
