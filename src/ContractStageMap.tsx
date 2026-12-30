import { createPattern } from './patterns/Pattern'
import { ContractStageMapView } from './patterns/views/ContractStageMap'

export type { ContractStageMapProps } from './patterns/views/ContractStageMap'

/** Transition matrix / Contracts. */
export const ContractStageMap = createPattern(ContractStageMapView)
