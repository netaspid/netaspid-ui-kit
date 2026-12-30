import { createPattern } from './patterns/Pattern'
import { ClinicSceneView } from './patterns/views/ClinicScene'

export type { ClinicSceneProps } from './patterns/views/ClinicScene'

/** Admission timing. */
export const ClinicScene = createPattern(ClinicSceneView)
