import { createPattern } from './patterns/Pattern'
import { RentalRuleView } from './patterns/views/RentalRule'

export type { RentalRuleProps } from './patterns/views/RentalRule'

/** Selection rule / Rental of equipment. */
export const RentalRule = createPattern(RentalRuleView)
