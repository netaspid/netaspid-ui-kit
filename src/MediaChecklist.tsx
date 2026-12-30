import { createPattern } from './patterns/Pattern'
import { MediaChecklistView } from './patterns/views/MediaChecklist'

export type { MediaChecklistProps } from './patterns/views/MediaChecklist'

/** Completeness check / Media planning. */
export const MediaChecklist = createPattern(MediaChecklistView)
