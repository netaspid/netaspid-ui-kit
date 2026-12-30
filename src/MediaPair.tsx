import { createPattern } from './patterns/Pattern'
import { MediaPairView } from './patterns/views/MediaPair'

export type { MediaPairProps } from './patterns/views/MediaPair'

/** Record comparison / Media planning. */
export const MediaPair = createPattern(MediaPairView)
