import { createPattern } from './patterns/Pattern'
import { HotelRuleView } from './patterns/views/HotelRule'

export type { HotelRuleProps } from './patterns/views/HotelRule'

/** Selection rule / Hotels. */
export const HotelRule = createPattern(HotelRuleView)
