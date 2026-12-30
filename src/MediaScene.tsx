import { createPattern } from './patterns/Pattern'
import { MediaSceneView } from './patterns/views/MediaScene'

export type { MediaSceneProps } from './patterns/views/MediaScene'

/** Showing plan. */
export const MediaScene = createPattern(MediaSceneView)
