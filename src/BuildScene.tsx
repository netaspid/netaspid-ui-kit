import { createPattern } from './patterns/Pattern'
import { BuildSceneView } from './patterns/views/BuildScene'

export type { BuildSceneProps } from './patterns/views/BuildScene'

/** Assembly time. */
export const BuildScene = createPattern(BuildSceneView)
