import { createPattern } from './patterns/Pattern'
import { SupplySignalView } from './patterns/views/SupplySignal'

export type { SupplySignalProps } from './patterns/views/SupplySignal'

/** Analytics dashboard / Procurement. */
export const SupplySignal = createPattern(SupplySignalView)
