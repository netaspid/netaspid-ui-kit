import { createPattern } from './patterns/Pattern'
import { GrantStageMapView } from './patterns/views/GrantStageMap'

export type { GrantStageMapProps } from './patterns/views/GrantStageMap'

/** Transition matrix / Grants. */
export const GrantStageMap = createPattern(GrantStageMapView)
