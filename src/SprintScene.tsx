import { createPattern } from './patterns/Pattern'
import { SprintSceneView } from './patterns/views/SprintScene'

export type { SprintSceneProps } from './patterns/views/SprintScene'

/** Load balance. */
export const SprintScene = createPattern(SprintSceneView)
