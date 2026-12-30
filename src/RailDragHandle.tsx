import { createPattern } from './patterns/Pattern'
import { RailDragHandleView } from './patterns/views/RailDragHandle'

export type { RailDragHandleProps } from './patterns/views/RailDragHandle'

/** Stops / The railway. */
export const RailDragHandle = createPattern(RailDragHandleView)
