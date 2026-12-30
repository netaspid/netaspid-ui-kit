import { createPattern } from './patterns/Pattern'
import { DesignSelectionTotalView } from './patterns/views/DesignSelectionTotal'

export type { DesignSelectionTotalProps } from './patterns/views/DesignSelectionTotal'

/** Selection total / Designing. */
export const DesignSelectionTotal = createPattern(DesignSelectionTotalView)
