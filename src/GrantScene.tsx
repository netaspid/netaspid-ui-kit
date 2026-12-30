import { createPattern } from './patterns/Pattern'
import { GrantSceneView } from './patterns/views/GrantScene'

export type { GrantSceneProps } from './patterns/views/GrantScene'

/** Review of the application. */
export const GrantScene = createPattern(GrantSceneView)
