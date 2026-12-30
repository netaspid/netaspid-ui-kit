import { createPattern } from './patterns/Pattern'
import { WaterPairView } from './patterns/views/WaterPair'

export type { WaterPairProps } from './patterns/views/WaterPair'

/** Record comparison / Water supply. */
export const WaterPair = createPattern(WaterPairView)
