import { createPattern } from './patterns/Pattern'
import { ContentChangesView } from './patterns/views/ContentChanges'

export type { ContentChangesProps } from './patterns/views/ContentChanges'

/** Change preview / Editorial. */
export const ContentChanges = createPattern(ContentChangesView)
