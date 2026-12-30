import { createPattern } from './patterns/Pattern'
import { MunicipalStageMapView } from './patterns/views/MunicipalStageMap'

export type { MunicipalStageMapProps } from './patterns/views/MunicipalStageMap'

/** Transition matrix / Urban services. */
export const MunicipalStageMap = createPattern(MunicipalStageMapView)
