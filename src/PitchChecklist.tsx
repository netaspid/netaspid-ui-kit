import { createPattern } from './patterns/Pattern'
import { PitchChecklistView } from './patterns/views/PitchChecklist'

export type { PitchChecklistProps } from './patterns/views/PitchChecklist'

/** Completeness check / Advertising agency. */
export const PitchChecklist = createPattern(PitchChecklistView)
