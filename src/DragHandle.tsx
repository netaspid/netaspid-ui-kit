import { createPattern } from './patterns/Pattern'
import { DragHandleView } from './patterns/views/DragHandle'

export type { DragHandleProps } from './patterns/views/DragHandle'

/** Transfer handle. */
export const DragHandle = createPattern(DragHandleView)
