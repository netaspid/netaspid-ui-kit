import { createPattern } from './patterns/Pattern'
import { MunicipalRuleView } from './patterns/views/MunicipalRule'

export type { MunicipalRuleProps } from './patterns/views/MunicipalRule'

/** Selection rule / Urban services. */
export const MunicipalRule = createPattern(MunicipalRuleView)
