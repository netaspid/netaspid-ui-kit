import { createPattern } from './patterns/Pattern'
import { CourierPairView } from './patterns/views/CourierPair'

export type { CourierPairProps } from './patterns/views/CourierPair'

/** Record comparison / Courier delivery. */
export const CourierPair = createPattern(CourierPairView)
