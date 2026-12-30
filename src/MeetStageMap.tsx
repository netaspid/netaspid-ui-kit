import { createPattern } from './patterns/Pattern'
import { MeetStageMapView } from './patterns/views/MeetStageMap'

export type { MeetStageMapProps } from './patterns/views/MeetStageMap'

/** Transition matrix / Negotiating. */
export const MeetStageMap = createPattern(MeetStageMapView)
