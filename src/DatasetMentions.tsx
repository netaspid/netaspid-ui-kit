import { createPattern } from './patterns/Pattern'
import { DatasetMentionsView } from './patterns/views/DatasetMentions'

export type { DatasetMentionsProps } from './patterns/views/DatasetMentions'

/** Editing / Data markup. */
export const DatasetMentions = createPattern(DatasetMentionsView)
