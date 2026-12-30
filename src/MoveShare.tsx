import { createPattern } from './patterns/Pattern'
import { MoveShareView } from './patterns/views/MoveShare'

export type { MoveShareProps } from './patterns/views/MoveShare'

/** Metric breakdown / Relocations. */
export const MoveShare = createPattern(MoveShareView)
