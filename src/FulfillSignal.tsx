import { createPattern } from './patterns/Pattern'
import { FulfillSignalView } from './patterns/views/FulfillSignal'

export type { FulfillSignalProps } from './patterns/views/FulfillSignal'

/** Analytics dashboard / Warehouse and equipment. */
export const FulfillSignal = createPattern(FulfillSignalView)
