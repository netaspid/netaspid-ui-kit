import { createPattern } from './patterns/Pattern'
import { PitchChangesView } from './patterns/views/PitchChanges'

export type { PitchChangesProps } from './patterns/views/PitchChanges'

/** Change preview / Advertising agency. */
export const PitchChanges = createPattern(PitchChangesView)
