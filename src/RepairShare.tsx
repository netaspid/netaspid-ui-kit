import { createPattern } from './patterns/Pattern'
import { RepairShareView } from './patterns/views/RepairShare'

export type { RepairShareProps } from './patterns/views/RepairShare'

/** Metric breakdown / Repair of machinery. */
export const RepairShare = createPattern(RepairShareView)
