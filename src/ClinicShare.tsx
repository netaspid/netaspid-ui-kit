import { createPattern } from './patterns/Pattern'
import { ClinicShareView } from './patterns/views/ClinicShare'

export type { ClinicShareProps } from './patterns/views/ClinicShare'

/** Metric breakdown / Enrollment in the clinic. */
export const ClinicShare = createPattern(ClinicShareView)
