import { createPattern } from './patterns/Pattern'
import { MoveStatusActionView } from './patterns/views/MoveStatusAction'

export type { MoveStatusActionProps } from './patterns/views/MoveStatusAction'

/** Status action / Relocations. */
export const MoveStatusAction = createPattern(MoveStatusActionView)
