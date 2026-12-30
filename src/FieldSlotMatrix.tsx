import { createPattern } from './patterns/Pattern'
import { FieldSlotMatrixView } from './patterns/views/FieldSlotMatrix'

export type { FieldSlotMatrixProps } from './patterns/views/FieldSlotMatrix'

/** Placement / On-site service. */
export const FieldSlotMatrix = createPattern(FieldSlotMatrixView)
