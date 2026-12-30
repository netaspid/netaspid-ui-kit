import { createPattern } from './patterns/Pattern'
import { PortSlotMatrixView } from './patterns/views/PortSlotMatrix'

export type { PortSlotMatrixProps } from './patterns/views/PortSlotMatrix'

/** Placement / Maritime logistics. */
export const PortSlotMatrix = createPattern(PortSlotMatrixView)
