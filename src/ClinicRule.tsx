import { createPattern } from './patterns/Pattern'
import { ClinicRuleView } from './patterns/views/ClinicRule'

export type { ClinicRuleProps } from './patterns/views/ClinicRule'

/** Selection rule / Enrollment in the clinic. */
export const ClinicRule = createPattern(ClinicRuleView)
