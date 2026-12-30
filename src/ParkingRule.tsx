import { createPattern } from './patterns/Pattern'
import { ParkingRuleView } from './patterns/views/ParkingRule'

export type { ParkingRuleProps } from './patterns/views/ParkingRule'

/** Selection rule / Parking. */
export const ParkingRule = createPattern(ParkingRuleView)
