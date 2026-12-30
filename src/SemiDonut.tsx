import { createPattern } from './patterns/Pattern'
import { SemiDonutView } from './patterns/views/SemiDonut'

export type { SemiDonutProps } from './patterns/views/SemiDonut'

/** Half-ring. */
export const SemiDonut = createPattern(SemiDonutView)
