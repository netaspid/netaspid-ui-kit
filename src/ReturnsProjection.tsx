import { createPattern } from './patterns/Pattern'
import { ReturnsProjectionView } from './patterns/views/ReturnsProjection'

export type { ReturnsProjectionProps } from './patterns/views/ReturnsProjection'

/** Period forecast / Reverse logistics. */
export const ReturnsProjection = createPattern(ReturnsProjectionView)
