import { createPattern } from './patterns/Pattern'
import { WarehouseMapView } from './patterns/views/WarehouseMap'

export type { WarehouseMapProps } from './patterns/views/WarehouseMap'

/** Address storage. */
export const WarehouseMap = createPattern(WarehouseMapView)
