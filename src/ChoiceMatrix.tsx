import { createPattern } from './patterns/Pattern'
import { ChoiceMatrixView } from './patterns/views/ChoiceMatrix'

export type { ChoiceMatrixProps } from './patterns/views/ChoiceMatrix'

/** Cell coordinates. */
export const ChoiceMatrix = createPattern(ChoiceMatrixView)
