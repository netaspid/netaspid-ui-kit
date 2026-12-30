import { createPattern } from './patterns/Pattern'
import { ReturnsSceneView } from './patterns/views/ReturnsScene'

export type { ReturnsSceneProps } from './patterns/views/ReturnsScene'

/** Return of goods. */
export const ReturnsScene = createPattern(ReturnsSceneView)
