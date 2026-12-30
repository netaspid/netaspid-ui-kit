import { createPattern } from './patterns/Pattern'
import { MoveSceneView } from './patterns/views/MoveScene'

export type { MoveSceneProps } from './patterns/views/MoveScene'

/** Transport of property. */
export const MoveScene = createPattern(MoveSceneView)
