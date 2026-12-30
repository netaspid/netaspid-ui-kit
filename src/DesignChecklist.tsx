import { createPattern } from './patterns/Pattern'
import { DesignChecklistView } from './patterns/views/DesignChecklist'

export type { DesignChecklistProps } from './patterns/views/DesignChecklist'

/** Completeness check / Designing. */
export const DesignChecklist = createPattern(DesignChecklistView)
