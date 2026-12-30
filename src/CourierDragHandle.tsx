import { createPattern } from './patterns/Pattern'
import { CourierDragHandleView } from './patterns/views/CourierDragHandle'

export type { CourierDragHandleProps } from './patterns/views/CourierDragHandle'

/** Stops / Courier delivery. */
export const CourierDragHandle = createPattern(CourierDragHandleView)
