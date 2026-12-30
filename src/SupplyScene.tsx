import { createPattern } from './patterns/Pattern'
import { SupplySceneView } from './patterns/views/SupplyScene'

export type { SupplySceneProps } from './patterns/views/SupplyScene'

/** Restocking. */
export const SupplyScene = createPattern(SupplySceneView)
