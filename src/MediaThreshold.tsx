import { createPattern } from './patterns/Pattern'
import { MediaThresholdView } from './patterns/views/MediaThreshold'

export type { MediaThresholdProps } from './patterns/views/MediaThreshold'

/** Threshold check / Media planning. */
export const MediaThreshold = createPattern(MediaThresholdView)
