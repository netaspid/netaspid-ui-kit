import { createPattern } from './patterns/Pattern'
import { PitchProjectionView } from './patterns/views/PitchProjection'

export type { PitchProjectionProps } from './patterns/views/PitchProjection'

/** Period forecast / Advertising agency. */
export const PitchProjection = createPattern(PitchProjectionView)
