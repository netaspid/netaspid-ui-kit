import { createPattern } from './patterns/Pattern'
import { MediaSelectionTotalView } from './patterns/views/MediaSelectionTotal'

export type { MediaSelectionTotalProps } from './patterns/views/MediaSelectionTotal'

/** Selection total / Media planning. */
export const MediaSelectionTotal = createPattern(MediaSelectionTotalView)
