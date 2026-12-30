import { createPattern } from './patterns/Pattern'
import { TowerPairView } from './patterns/views/TowerPair'

export type { TowerPairProps } from './patterns/views/TowerPair'

/** Record comparison / Telecom. */
export const TowerPair = createPattern(TowerPairView)
