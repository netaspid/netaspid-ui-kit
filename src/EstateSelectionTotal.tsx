import { createPattern } from './patterns/Pattern'
import { EstateSelectionTotalView } from './patterns/views/EstateSelectionTotal'

export type { EstateSelectionTotalProps } from './patterns/views/EstateSelectionTotal'

/** Selection total / Real estate. */
export const EstateSelectionTotal = createPattern(EstateSelectionTotalView)
