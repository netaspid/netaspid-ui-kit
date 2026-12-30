import { createPattern } from './patterns/Pattern'
import { SalonSceneView } from './patterns/views/SalonScene'

export type { SalonSceneProps } from './patterns/views/SalonScene'

/** Master’s schedule. */
export const SalonScene = createPattern(SalonSceneView)
