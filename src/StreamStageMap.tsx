import { createPattern } from './patterns/Pattern'
import { StreamStageMapView } from './patterns/views/StreamStageMap'

export type { StreamStageMapProps } from './patterns/views/StreamStageMap'

/** Transition matrix / Streaming. */
export const StreamStageMap = createPattern(StreamStageMapView)
