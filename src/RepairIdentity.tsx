import { createPattern } from './patterns/Pattern'
import { RepairIdentityView } from './patterns/views/RepairIdentity'

export type { RepairIdentityProps } from './patterns/views/RepairIdentity'

/** Item details / Repair of machinery. */
export const RepairIdentity = createPattern(RepairIdentityView)
