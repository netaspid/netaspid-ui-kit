import { createPattern } from './patterns/Pattern'
import { CloudSceneView } from './patterns/views/CloudScene'

export type { CloudSceneProps } from './patterns/views/CloudScene'

/** Project quota. */
export const CloudScene = createPattern(CloudSceneView)
