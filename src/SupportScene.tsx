import { createPattern } from './patterns/Pattern'
import { SupportSceneView } from './patterns/views/SupportScene'

export type { SupportSceneProps } from './patterns/views/SupportScene'

/** Routing of circulation. */
export const SupportScene = createPattern(SupportSceneView)
