import { createPattern } from './patterns/Pattern'
import { PyramidView } from './patterns/views/Pyramid'

export type { PyramidProps } from './patterns/views/Pyramid'

/** Pyramid. */
export const Pyramid = createPattern(PyramidView)
