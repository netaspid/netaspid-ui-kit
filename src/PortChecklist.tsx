import { createPattern } from './patterns/Pattern'
import { PortChecklistView } from './patterns/views/PortChecklist'

export type { PortChecklistProps } from './patterns/views/PortChecklist'

/** Completeness check / Maritime logistics. */
export const PortChecklist = createPattern(PortChecklistView)
