import { createPattern } from './patterns/Pattern'
import { CloudChecklistView } from './patterns/views/CloudChecklist'

export type { CloudChecklistProps } from './patterns/views/CloudChecklist'

/** Completeness check / Cloud resources. */
export const CloudChecklist = createPattern(CloudChecklistView)
