import { createPattern } from './patterns/Pattern'
import { MovePairView } from './patterns/views/MovePair'

export type { MovePairProps } from './patterns/views/MovePair'

/** Record comparison / Relocations. */
export const MovePair = createPattern(MovePairView)
