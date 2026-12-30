import { createPattern } from './patterns/Pattern'
import { MoveProjectionView } from './patterns/views/MoveProjection'

export type { MoveProjectionProps } from './patterns/views/MoveProjection'

/** Period forecast / Relocations. */
export const MoveProjection = createPattern(MoveProjectionView)
