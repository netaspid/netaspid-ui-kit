import { createPattern } from './patterns/Pattern'
import { ReleaseChecklistView } from './patterns/views/ReleaseChecklist'

export type { ReleaseChecklistProps } from './patterns/views/ReleaseChecklist'

/** Verification of release. */
export const ReleaseChecklist = createPattern(ReleaseChecklistView)
