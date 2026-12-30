import { createPattern } from './patterns/Pattern'
import { EstateSceneView } from './patterns/views/EstateScene'

export type { EstateSceneProps } from './patterns/views/EstateScene'

/** Display of the object. */
export const EstateScene = createPattern(EstateSceneView)
