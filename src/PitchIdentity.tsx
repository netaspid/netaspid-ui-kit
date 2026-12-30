import { createPattern } from './patterns/Pattern'
import { PitchIdentityView } from './patterns/views/PitchIdentity'

export type { PitchIdentityProps } from './patterns/views/PitchIdentity'

/** Item details / Advertising agency. */
export const PitchIdentity = createPattern(PitchIdentityView)
