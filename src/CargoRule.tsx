import { createPattern } from './patterns/Pattern'
import { CargoRuleView } from './patterns/views/CargoRule'

export type { CargoRuleProps } from './patterns/views/CargoRule'

/** Selection rule / Transportation. */
export const CargoRule = createPattern(CargoRuleView)
