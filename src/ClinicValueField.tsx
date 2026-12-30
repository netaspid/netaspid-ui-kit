import { createPattern } from './patterns/Pattern'
import { ClinicValueFieldView } from './patterns/views/ClinicValueField'

export type { ClinicValueFieldProps } from './patterns/views/ClinicValueField'

/** Baseline deviation / Enrollment in the clinic. */
export const ClinicValueField = createPattern(ClinicValueFieldView)
