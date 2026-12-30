import { createPattern } from './patterns/Pattern'
import { PitchMentionsView } from './patterns/views/PitchMentions'

export type { PitchMentionsProps } from './patterns/views/PitchMentions'

/** Editing / Advertising agency. */
export const PitchMentions = createPattern(PitchMentionsView)
