import { createPattern } from './patterns/Pattern'
import { AccountStageMapView } from './patterns/views/AccountStageMap'

export type { AccountStageMapProps } from './patterns/views/AccountStageMap'

/** Transition matrix / Banking. */
export const AccountStageMap = createPattern(AccountStageMapView)
