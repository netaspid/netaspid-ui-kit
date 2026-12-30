import { createPattern } from './patterns/Pattern'
import { ChangeSetView } from './patterns/views/ChangeSet'

export type { ChangeSetProps } from './patterns/views/ChangeSet'

/** Preview of edits. */
export const ChangeSet = createPattern(ChangeSetView)
