import { createPattern } from './patterns/Pattern'
import { MoveDragHandleView } from './patterns/views/MoveDragHandle'

export type { MoveDragHandleProps } from './patterns/views/MoveDragHandle'

/** Stops / Relocations. */
export const MoveDragHandle = createPattern(MoveDragHandleView)
