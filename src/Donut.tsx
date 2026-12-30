import { createPattern } from './patterns/Pattern'
import { DonutView } from './patterns/views/Donut'

export type { DonutProps } from './patterns/views/Donut'

/** Annular diagram. */
export const Donut = createPattern(DonutView)
