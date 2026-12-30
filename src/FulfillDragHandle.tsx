import { createPattern } from './patterns/Pattern'
import { FulfillDragHandleView } from './patterns/views/FulfillDragHandle'

export type { FulfillDragHandleProps } from './patterns/views/FulfillDragHandle'

/** Stops / Warehouse and equipment. */
export const FulfillDragHandle = createPattern(FulfillDragHandleView)
