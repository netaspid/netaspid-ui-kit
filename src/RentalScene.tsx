import { createPattern } from './patterns/Pattern'
import { RentalSceneView } from './patterns/views/RentalScene'

export type { RentalSceneProps } from './patterns/views/RentalScene'

/** Selection of kit. */
export const RentalScene = createPattern(RentalSceneView)
