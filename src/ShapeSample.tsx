import { createPattern } from './patterns/Pattern'
import { ShapeSampleView } from './patterns/views/ShapeSample'

export type { ShapeSampleProps } from './patterns/views/ShapeSample'

/** Corner shape. */
export const ShapeSample = createPattern(ShapeSampleView)
