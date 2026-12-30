import { createPattern } from './patterns/Pattern'
import { FleetDragHandleView } from './patterns/views/FleetDragHandle'

export type { FleetDragHandleProps } from './patterns/views/FleetDragHandle'

/** Stops / Fleet management. */
export const FleetDragHandle = createPattern(FleetDragHandleView)
