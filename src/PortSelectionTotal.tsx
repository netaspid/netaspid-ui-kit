import { createPattern } from './patterns/Pattern'
import { PortSelectionTotalView } from './patterns/views/PortSelectionTotal'

export type { PortSelectionTotalProps } from './patterns/views/PortSelectionTotal'

/** Selection total / Maritime logistics. */
export const PortSelectionTotal = createPattern(PortSelectionTotalView)
