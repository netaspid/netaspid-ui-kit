import { createPattern } from './patterns/Pattern'
import { PitchStatusActionView } from './patterns/views/PitchStatusAction'

export type { PitchStatusActionProps } from './patterns/views/PitchStatusAction'

/** Status action / Advertising agency. */
export const PitchStatusAction = createPattern(PitchStatusActionView)
