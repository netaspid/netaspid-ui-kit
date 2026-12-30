import { createPattern } from './patterns/Pattern'
import { RepairLookupView } from './patterns/views/RepairLookup'

export type { RepairLookupProps } from './patterns/views/RepairLookup'

/** Item lookup / Repair of machinery. */
export const RepairLookup = createPattern(RepairLookupView)
