import { createPattern } from './patterns/Pattern'
import { HotelSceneView } from './patterns/views/HotelScene'

export type { HotelSceneProps } from './patterns/views/HotelScene'

/** Settlement plan. */
export const HotelScene = createPattern(HotelSceneView)
