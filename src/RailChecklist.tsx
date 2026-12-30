import { createPattern } from './patterns/Pattern'
import { RailChecklistView } from './patterns/views/RailChecklist'

export type { RailChecklistProps } from './patterns/views/RailChecklist'

/** Completeness check / The railway. */
export const RailChecklist = createPattern(RailChecklistView)
