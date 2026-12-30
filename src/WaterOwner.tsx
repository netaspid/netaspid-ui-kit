import { createPattern } from './patterns/Pattern'
import { WaterOwnerView } from './patterns/views/WaterOwner'

export type { WaterOwnerProps } from './patterns/views/WaterOwner'

/** Assignee selection / Water supply. */
export const WaterOwner = createPattern(WaterOwnerView)
