import { createPattern } from './patterns/Pattern'
import { EstateChecklistView } from './patterns/views/EstateChecklist'

export type { EstateChecklistProps } from './patterns/views/EstateChecklist'

/** Completeness check / Real estate. */
export const EstateChecklist = createPattern(EstateChecklistView)
