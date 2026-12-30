import { createPattern } from './patterns/Pattern'
import { DotMatrixView } from './patterns/views/DotMatrix'

export type { DotMatrixProps } from './patterns/views/DotMatrix'

/** Point matrix. */
export const DotMatrix = createPattern(DotMatrixView)
