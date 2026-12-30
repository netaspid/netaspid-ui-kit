import { createPattern } from './patterns/Pattern'
import { CargoSceneView } from './patterns/views/CargoScene'

export type { CargoSceneProps } from './patterns/views/CargoScene'

/** Shipment of the lot. */
export const CargoScene = createPattern(CargoSceneView)
