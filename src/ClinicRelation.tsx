import { createPattern } from './patterns/Pattern'
import { ClinicRelationView } from './patterns/views/ClinicRelation'

export type { ClinicRelationProps } from './patterns/views/ClinicRelation'

/** Related item / Enrollment in the clinic. */
export const ClinicRelation = createPattern(ClinicRelationView)
