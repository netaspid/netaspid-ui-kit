import { createPattern } from './patterns/Pattern'
import { RepairSelectionTotalView } from './patterns/views/RepairSelectionTotal'

export type { RepairSelectionTotalProps } from './patterns/views/RepairSelectionTotal'

/** Selection total / Repair of machinery. */
export const RepairSelectionTotal = createPattern(RepairSelectionTotalView)
