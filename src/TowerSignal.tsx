import { createPattern } from './patterns/Pattern'
import { TowerSignalView } from './patterns/views/TowerSignal'

export type { TowerSignalProps } from './patterns/views/TowerSignal'

/** Analytics dashboard / Telecom. */
export const TowerSignal = createPattern(TowerSignalView)
