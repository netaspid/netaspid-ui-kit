import { createPattern } from './patterns/Pattern'
import { KbdSequenceView } from './patterns/views/KbdSequence'

export type { KbdSequenceProps } from './patterns/views/KbdSequence'

/** Key sequences. */
export const KbdSequence = createPattern(KbdSequenceView)
