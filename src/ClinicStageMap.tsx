import { createPattern } from './patterns/Pattern'
import { ClinicStageMapView } from './patterns/views/ClinicStageMap'

export type { ClinicStageMapProps } from './patterns/views/ClinicStageMap'

/** Transition matrix / Enrollment in the clinic. */
export const ClinicStageMap = createPattern(ClinicStageMapView)
