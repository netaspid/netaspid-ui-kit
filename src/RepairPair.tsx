import { createPattern } from './patterns/Pattern'
import { RepairPairView } from './patterns/views/RepairPair'

export type { RepairPairProps } from './patterns/views/RepairPair'

/** Record comparison / Repair of machinery. */
export const RepairPair = createPattern(RepairPairView)
