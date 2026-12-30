import { createPattern } from './patterns/Pattern'
import { FundStageMapView } from './patterns/views/FundStageMap'

export type { FundStageMapProps } from './patterns/views/FundStageMap'

/** Transition matrix / Charity. */
export const FundStageMap = createPattern(FundStageMapView)
