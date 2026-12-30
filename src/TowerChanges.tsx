import { createPattern } from './patterns/Pattern'
import { TowerChangesView } from './patterns/views/TowerChanges'

export type { TowerChangesProps } from './patterns/views/TowerChanges'

/** Change preview / Telecom. */
export const TowerChanges = createPattern(TowerChangesView)
