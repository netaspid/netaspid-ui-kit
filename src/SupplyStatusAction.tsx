import { createPattern } from './patterns/Pattern'
import { SupplyStatusActionView } from './patterns/views/SupplyStatusAction'

export type { SupplyStatusActionProps } from './patterns/views/SupplyStatusAction'

/** Status action / Procurement. */
export const SupplyStatusAction = createPattern(SupplyStatusActionView)
