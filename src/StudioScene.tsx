import { createPattern } from './patterns/Pattern'
import { StudioSceneView } from './patterns/views/StudioScene'

export type { StudioSceneProps } from './patterns/views/StudioScene'

/** Rental of a film room. */
export const StudioScene = createPattern(StudioSceneView)
