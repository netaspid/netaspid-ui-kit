import { createPattern } from './patterns/Pattern'
import { SupportSelectionTotalView } from './patterns/views/SupportSelectionTotal'

export type { SupportSelectionTotalProps } from './patterns/views/SupportSelectionTotal'

/** Selection total / Support. */
export const SupportSelectionTotal = createPattern(SupportSelectionTotalView)
