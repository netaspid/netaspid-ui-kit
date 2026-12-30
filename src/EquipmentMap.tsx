import { createPattern } from './patterns/Pattern'
import { EquipmentMapView } from './patterns/views/EquipmentMap'

export type { EquipmentMapProps } from './patterns/views/EquipmentMap'

/** Equipment map. */
export const EquipmentMap = createPattern(EquipmentMapView)
