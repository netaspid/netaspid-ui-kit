import { createPattern } from './patterns/Pattern'
import { PitchOwnerView } from './patterns/views/PitchOwner'

export type { PitchOwnerProps } from './patterns/views/PitchOwner'

/** Assignee selection / Advertising agency. */
export const PitchOwner = createPattern(PitchOwnerView)
