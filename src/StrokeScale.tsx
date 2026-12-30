import { createPattern } from './patterns/Pattern'
import { StrokeScaleView } from './patterns/views/StrokeScale'

export type { StrokeScaleProps } from './patterns/views/StrokeScale'

/** Line thickness. */
export const StrokeScale = createPattern(StrokeScaleView)
