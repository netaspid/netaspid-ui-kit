import { createPattern } from './patterns/Pattern'
import { PolarAreaView } from './patterns/views/PolarArea'

export type { PolarAreaProps } from './patterns/views/PolarArea'

/** Polar sectors. */
export const PolarArea = createPattern(PolarAreaView)
