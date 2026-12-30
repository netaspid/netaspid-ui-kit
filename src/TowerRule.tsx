import { createPattern } from './patterns/Pattern'
import { TowerRuleView } from './patterns/views/TowerRule'

export type { TowerRuleProps } from './patterns/views/TowerRule'

/** Selection rule / Telecom. */
export const TowerRule = createPattern(TowerRuleView)
