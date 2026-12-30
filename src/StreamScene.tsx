import { createPattern } from './patterns/Pattern'
import { StreamSceneView } from './patterns/views/StreamScene'

export type { StreamSceneProps } from './patterns/views/StreamScene'

/** Audience analysis. */
export const StreamScene = createPattern(StreamSceneView)
