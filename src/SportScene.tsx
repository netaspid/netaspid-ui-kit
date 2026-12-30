import { createPattern } from './patterns/Pattern'
import { SportSceneView } from './patterns/views/SportScene'

export type { SportSceneProps } from './patterns/views/SportScene'

/** Training planning. */
export const SportScene = createPattern(SportSceneView)
