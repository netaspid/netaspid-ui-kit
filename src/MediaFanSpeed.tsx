import { createPattern } from './patterns/Pattern'
import { MediaFanSpeedView } from './patterns/views/MediaFanSpeed'

export type { MediaFanSpeedProps } from './patterns/views/MediaFanSpeed'

/** Regulator / Media planning. */
export const MediaFanSpeed = createPattern(MediaFanSpeedView)
