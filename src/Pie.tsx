import { createPattern } from './patterns/Pattern'
import { PieView } from './patterns/views/Pie'

export type { PieProps } from './patterns/views/Pie'

/** A circular diagram. */
export const Pie = createPattern(PieView)
