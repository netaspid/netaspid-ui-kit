import { createPattern } from './patterns/Pattern'
import { RepairChangesView } from './patterns/views/RepairChanges'

export type { RepairChangesProps } from './patterns/views/RepairChanges'

/** Change preview / Repair of machinery. */
export const RepairChanges = createPattern(RepairChangesView)
