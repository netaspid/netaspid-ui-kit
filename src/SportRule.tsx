import { createPattern } from './patterns/Pattern'
import { SportRuleView } from './patterns/views/SportRule'

export type { SportRuleProps } from './patterns/views/SportRule'

/** Selection rule / Sports clubs. */
export const SportRule = createPattern(SportRuleView)
