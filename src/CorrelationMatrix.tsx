import { createPattern } from './patterns/Pattern'
import { CorrelationMatrixView } from './patterns/views/CorrelationMatrix'

export type { CorrelationMatrixProps } from './patterns/views/CorrelationMatrix'

/** Correlation. */
export const CorrelationMatrix = createPattern(CorrelationMatrixView)
