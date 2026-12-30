import { createPattern } from './patterns/Pattern'
import { SupplyChangesView } from './patterns/views/SupplyChanges'

export type { SupplyChangesProps } from './patterns/views/SupplyChanges'

/** Change preview / Procurement. */
export const SupplyChanges = createPattern(SupplyChangesView)
