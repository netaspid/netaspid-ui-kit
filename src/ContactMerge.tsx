import { createPattern } from './patterns/Pattern'
import { ContactMergeView } from './patterns/views/ContactMerge'

export type { ContactMergeProps } from './patterns/views/ContactMerge'

/** Consolidation. */
export const ContactMerge = createPattern(ContactMergeView)
