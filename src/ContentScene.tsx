import { createPattern } from './patterns/Pattern'
import { ContentSceneView } from './patterns/views/ContentScene'

export type { ContentSceneProps } from './patterns/views/ContentScene'

/** Editorial cycle. */
export const ContentScene = createPattern(ContentSceneView)
