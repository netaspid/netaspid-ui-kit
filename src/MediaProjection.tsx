import { createPattern } from './patterns/Pattern'
import { MediaProjectionView } from './patterns/views/MediaProjection'

export type { MediaProjectionProps } from './patterns/views/MediaProjection'

/** Period forecast / Media planning. */
export const MediaProjection = createPattern(MediaProjectionView)
