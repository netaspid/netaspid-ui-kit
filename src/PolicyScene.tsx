import { createPattern } from './patterns/Pattern'
import { PolicySceneView } from './patterns/views/PolicyScene'

export type { PolicySceneProps } from './patterns/views/PolicyScene'

/** Verification of the application. */
export const PolicyScene = createPattern(PolicySceneView)
