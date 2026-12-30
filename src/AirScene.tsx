import { createPattern } from './patterns/Pattern'
import { AirSceneView } from './patterns/views/AirScene'

export type { AirSceneProps } from './patterns/views/AirScene'

/** Testimony analysis. */
export const AirScene = createPattern(AirSceneView)
