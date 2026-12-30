import { createPattern } from './patterns/Pattern'
import { PitchShareView } from './patterns/views/PitchShare'

export type { PitchShareProps } from './patterns/views/PitchShare'

/** Metric breakdown / Advertising agency. */
export const PitchShare = createPattern(PitchShareView)
