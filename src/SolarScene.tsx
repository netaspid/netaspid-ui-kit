import { createPattern } from './patterns/Pattern'
import { SolarSceneView } from './patterns/views/SolarScene'

export type { SolarSceneProps } from './patterns/views/SolarScene'

/** Analysis of output. */
export const SolarScene = createPattern(SolarSceneView)
