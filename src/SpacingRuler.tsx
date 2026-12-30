import { createPattern } from './patterns/Pattern'
import { SpacingRulerView } from './patterns/views/SpacingRuler'

export type { SpacingRulerProps } from './patterns/views/SpacingRuler'

/** Detachment between blocks. */
export const SpacingRuler = createPattern(SpacingRulerView)
