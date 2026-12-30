import { createPattern } from './patterns/Pattern'
import { MoveRuleView } from './patterns/views/MoveRule'

export type { MoveRuleProps } from './patterns/views/MoveRule'

/** Selection rule / Relocations. */
export const MoveRule = createPattern(MoveRuleView)
