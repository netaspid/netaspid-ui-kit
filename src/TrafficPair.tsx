import { createPattern } from './patterns/Pattern'
import { TrafficPairView } from './patterns/views/TrafficPair'

export type { TrafficPairProps } from './patterns/views/TrafficPair'

/** Incoming and Outgoing Traffic. */
export const TrafficPair = createPattern(TrafficPairView)
