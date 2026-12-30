import { createPattern } from './patterns/Pattern'
import { ClinicBatchView } from './patterns/views/ClinicBatch'

export type { ClinicBatchProps } from './patterns/views/ClinicBatch'

/** Batch operation / Enrollment in the clinic. */
export const ClinicBatch = createPattern(ClinicBatchView)
