import { createPattern } from './patterns/Pattern'
import { RepairSignalView } from './patterns/views/RepairSignal'

export type { RepairSignalProps } from './patterns/views/RepairSignal'

/** Analytics dashboard / Repair of machinery. */
export const RepairSignal = createPattern(RepairSignalView)
