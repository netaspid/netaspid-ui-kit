import { createPattern } from './patterns/Pattern'
import { ContentChecklistView } from './patterns/views/ContentChecklist'

export type { ContentChecklistProps } from './patterns/views/ContentChecklist'

/** Completeness check / Editorial. */
export const ContentChecklist = createPattern(ContentChecklistView)
