import { createPattern } from './patterns/Pattern'
import { MediaSignalView } from './patterns/views/MediaSignal'

export type { MediaSignalProps } from './patterns/views/MediaSignal'

/** Analytics dashboard / Media planning. */
export const MediaSignal = createPattern(MediaSignalView)
