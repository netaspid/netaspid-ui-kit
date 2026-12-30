import { createPattern } from './patterns/Pattern'
import { ContentSelectionTotalView } from './patterns/views/ContentSelectionTotal'

export type { ContentSelectionTotalProps } from './patterns/views/ContentSelectionTotal'

/** Selection total / Editorial. */
export const ContentSelectionTotal = createPattern(ContentSelectionTotalView)
