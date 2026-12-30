import { createPattern } from './patterns/Pattern'
import { TowerProjectionView } from './patterns/views/TowerProjection'

export type { TowerProjectionProps } from './patterns/views/TowerProjection'

/** Period forecast / Telecom. */
export const TowerProjection = createPattern(TowerProjectionView)
