import { createPattern } from './patterns/Pattern'
import { ClinicThresholdView } from './patterns/views/ClinicThreshold'

export type { ClinicThresholdProps } from './patterns/views/ClinicThreshold'

/** Threshold check / Enrollment in the clinic. */
export const ClinicThreshold = createPattern(ClinicThresholdView)
