import { createPattern } from './patterns/Pattern'
import { TowerShareView } from './patterns/views/TowerShare'

export type { TowerShareProps } from './patterns/views/TowerShare'

/** Metric breakdown / Telecom. */
export const TowerShare = createPattern(TowerShareView)
