import { createPattern } from './patterns/Pattern'
import { SalonRuleView } from './patterns/views/SalonRule'

export type { SalonRuleProps } from './patterns/views/SalonRule'

/** Selection rule / Salons and services. */
export const SalonRule = createPattern(SalonRuleView)
