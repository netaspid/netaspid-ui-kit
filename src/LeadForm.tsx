import { createPattern } from './patterns/Pattern'
import { LeadFormView } from './patterns/views/LeadForm'

export type { LeadFormProps } from './patterns/views/LeadForm'

/** Lead form. */
export const LeadForm = createPattern(LeadFormView)
