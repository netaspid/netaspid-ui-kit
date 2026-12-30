import { createPattern } from './patterns/Pattern'
import { MediaShareView } from './patterns/views/MediaShare'

export type { MediaShareProps } from './patterns/views/MediaShare'

/** Metric breakdown / Media planning. */
export const MediaShare = createPattern(MediaShareView)
