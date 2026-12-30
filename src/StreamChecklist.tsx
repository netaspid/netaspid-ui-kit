import { createPattern } from './patterns/Pattern'
import { StreamChecklistView } from './patterns/views/StreamChecklist'

export type { StreamChecklistProps } from './patterns/views/StreamChecklist'

/** Completeness check / Streaming. */
export const StreamChecklist = createPattern(StreamChecklistView)
