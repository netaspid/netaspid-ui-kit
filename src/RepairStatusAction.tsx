import { createPattern } from './patterns/Pattern'
import { RepairStatusActionView } from './patterns/views/RepairStatusAction'

export type { RepairStatusActionProps } from './patterns/views/RepairStatusAction'

/** Status action / Repair of machinery. */
export const RepairStatusAction = createPattern(RepairStatusActionView)
