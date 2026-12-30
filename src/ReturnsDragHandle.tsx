import { createPattern } from './patterns/Pattern'
import { ReturnsDragHandleView } from './patterns/views/ReturnsDragHandle'

export type { ReturnsDragHandleProps } from './patterns/views/ReturnsDragHandle'

/** Stops / Reverse logistics. */
export const ReturnsDragHandle = createPattern(ReturnsDragHandleView)
