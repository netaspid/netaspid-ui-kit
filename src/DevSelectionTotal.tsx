import { createPattern } from './patterns/Pattern'
import { DevSelectionTotalView } from './patterns/views/DevSelectionTotal'

export type { DevSelectionTotalProps } from './patterns/views/DevSelectionTotal'

/** Selection total / Development of software. */
export const DevSelectionTotal = createPattern(DevSelectionTotalView)
