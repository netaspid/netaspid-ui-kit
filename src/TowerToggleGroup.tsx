import { createPattern } from './patterns/Pattern'
import { TowerToggleGroupView } from './patterns/views/TowerToggleGroup'

export type { TowerToggleGroupProps } from './patterns/views/TowerToggleGroup'

/** Channels / Telecom. */
export const TowerToggleGroup = createPattern(TowerToggleGroupView)
