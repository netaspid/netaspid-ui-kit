import { createPattern } from './patterns/Pattern'
import { ReturnsShareView } from './patterns/views/ReturnsShare'

export type { ReturnsShareProps } from './patterns/views/ReturnsShare'

/** Metric breakdown / Reverse logistics. */
export const ReturnsShare = createPattern(ReturnsShareView)
