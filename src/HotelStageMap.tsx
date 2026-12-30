import { createPattern } from './patterns/Pattern'
import { HotelStageMapView } from './patterns/views/HotelStageMap'

export type { HotelStageMapProps } from './patterns/views/HotelStageMap'

/** Transition matrix / Hotels. */
export const HotelStageMap = createPattern(HotelStageMapView)
