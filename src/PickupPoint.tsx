import { createPattern } from './patterns/Pattern'
import { PickupPointView } from './patterns/views/PickupPoint'

export type { PickupPointProps } from './patterns/views/PickupPoint'

/** Point of issue. */
export const PickupPoint = createPattern(PickupPointView)
