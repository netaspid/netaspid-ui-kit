import { createPattern } from './patterns/Pattern'
import { StreamAnomalyMapView } from './patterns/views/StreamAnomalyMap'

export type { StreamAnomalyMapProps } from './patterns/views/StreamAnomalyMap'

/** Map of events / Streaming. */
export const StreamAnomalyMap = createPattern(StreamAnomalyMapView)
