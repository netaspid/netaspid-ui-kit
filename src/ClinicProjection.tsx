import { createPattern } from './patterns/Pattern'
import { ClinicProjectionView } from './patterns/views/ClinicProjection'

export type { ClinicProjectionProps } from './patterns/views/ClinicProjection'

/** Period forecast / Enrollment in the clinic. */
export const ClinicProjection = createPattern(ClinicProjectionView)
