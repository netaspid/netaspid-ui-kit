import { createPattern } from './patterns/Pattern'
import { RepairProjectionView } from './patterns/views/RepairProjection'

export type { RepairProjectionProps } from './patterns/views/RepairProjection'

/** Period forecast / Repair of machinery. */
export const RepairProjection = createPattern(RepairProjectionView)
