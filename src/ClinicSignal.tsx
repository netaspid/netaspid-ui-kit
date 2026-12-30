import { createPattern } from './patterns/Pattern'
import { ClinicSignalView } from './patterns/views/ClinicSignal'

export type { ClinicSignalProps } from './patterns/views/ClinicSignal'

/** Analytics dashboard / Enrollment in the clinic. */
export const ClinicSignal = createPattern(ClinicSignalView)
