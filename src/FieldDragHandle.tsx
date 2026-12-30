import { createPattern } from './patterns/Pattern'
import { FieldDragHandleView } from './patterns/views/FieldDragHandle'

export type { FieldDragHandleProps } from './patterns/views/FieldDragHandle'

/** Stops / On-site service. */
export const FieldDragHandle = createPattern(FieldDragHandleView)
