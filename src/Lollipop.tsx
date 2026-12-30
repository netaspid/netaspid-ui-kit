import { createPattern } from './patterns/Pattern'
import { LollipopView } from './patterns/views/Lollipop'

export type { LollipopProps } from './patterns/views/Lollipop'

/** Lines with points. */
export const Lollipop = createPattern(LollipopView)
