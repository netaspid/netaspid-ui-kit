import { createPattern } from './patterns/Pattern'
import { TowerLookupView } from './patterns/views/TowerLookup'

export type { TowerLookupProps } from './patterns/views/TowerLookup'

/** Item lookup / Telecom. */
export const TowerLookup = createPattern(TowerLookupView)
