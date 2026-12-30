import { createPattern } from './patterns/Pattern'
import { OnboardSceneView } from './patterns/views/OnboardScene'

export type { OnboardSceneProps } from './patterns/views/OnboardScene'

/** Exit of staff member. */
export const OnboardScene = createPattern(OnboardSceneView)
