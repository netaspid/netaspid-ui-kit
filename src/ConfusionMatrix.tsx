import { createPattern } from './patterns/Pattern'
import { ConfusionMatrixView } from './patterns/views/ConfusionMatrix'

export type { ConfusionMatrixProps } from './patterns/views/ConfusionMatrix'

/** Matrix of errors. */
export const ConfusionMatrix = createPattern(ConfusionMatrixView)
