import { createPattern } from './patterns/Pattern'
import { MuseumStageMapView } from './patterns/views/MuseumStageMap'

export type { MuseumStageMapProps } from './patterns/views/MuseumStageMap'

/** Transition matrix / Museum funds. */
export const MuseumStageMap = createPattern(MuseumStageMapView)
