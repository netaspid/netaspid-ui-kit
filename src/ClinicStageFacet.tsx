import { createPattern } from './patterns/Pattern'
import { ClinicStageFacetView } from './patterns/views/ClinicStageFacet'

export type { ClinicStageFacetProps } from './patterns/views/ClinicStageFacet'

/** Stage filter / Enrollment in the clinic. */
export const ClinicStageFacet = createPattern(ClinicStageFacetView)
