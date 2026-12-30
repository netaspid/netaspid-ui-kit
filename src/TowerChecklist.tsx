import { createPattern } from './patterns/Pattern'
import { TowerChecklistView } from './patterns/views/TowerChecklist'

export type { TowerChecklistProps } from './patterns/views/TowerChecklist'

/** Completeness check / Telecom. */
export const TowerChecklist = createPattern(TowerChecklistView)
