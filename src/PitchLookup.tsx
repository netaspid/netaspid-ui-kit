import { createPattern } from './patterns/Pattern'
import { PitchLookupView } from './patterns/views/PitchLookup'

export type { PitchLookupProps } from './patterns/views/PitchLookup'

/** Item lookup / Advertising agency. */
export const PitchLookup = createPattern(PitchLookupView)
