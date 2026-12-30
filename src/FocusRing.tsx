import { createPattern } from './patterns/Pattern'
import { FocusRingView } from './patterns/views/FocusRing'

export type { FocusRingProps } from './patterns/views/FocusRing'

/** Focus indicator. */
export const FocusRing = createPattern(FocusRingView)
