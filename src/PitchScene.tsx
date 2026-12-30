import { createPattern } from './patterns/Pattern'
import { PitchSceneView } from './patterns/views/PitchScene'

export type { PitchSceneProps } from './patterns/views/PitchScene'

/** Creativity testing. */
export const PitchScene = createPattern(PitchSceneView)
