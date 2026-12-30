import { createPattern } from './patterns/Pattern'
import { LicenseSceneView } from './patterns/views/LicenseScene'

export type { LicenseSceneProps } from './patterns/views/LicenseScene'

/** Distribution of licences. */
export const LicenseScene = createPattern(LicenseSceneView)
