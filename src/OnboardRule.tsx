import { createPattern } from './patterns/Pattern'
import { OnboardRuleView } from './patterns/views/OnboardRule'

export type { OnboardRuleProps } from './patterns/views/OnboardRule'

/** Selection rule / Staff adaptation. */
export const OnboardRule = createPattern(OnboardRuleView)
