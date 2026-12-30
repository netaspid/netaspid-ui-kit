import { createPattern } from './patterns/Pattern'
import { ParkingSceneView } from './patterns/views/ParkingScene'

export type { ParkingSceneProps } from './patterns/views/ParkingScene'

/** Parking load. */
export const ParkingScene = createPattern(ParkingSceneView)
