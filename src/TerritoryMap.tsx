import { createPattern } from './patterns/Pattern'
import { TerritoryMapView } from './patterns/views/TerritoryMap'

export type { TerritoryMapProps } from './patterns/views/TerritoryMap'

/** Sales zones. */
export const TerritoryMap = createPattern(TerritoryMapView)
