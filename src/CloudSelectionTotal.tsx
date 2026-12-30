import { createPattern } from './patterns/Pattern'
import { CloudSelectionTotalView } from './patterns/views/CloudSelectionTotal'

export type { CloudSelectionTotalProps } from './patterns/views/CloudSelectionTotal'

/** Selection total / Cloud resources. */
export const CloudSelectionTotal = createPattern(CloudSelectionTotalView)
