import { createPattern } from './patterns/Pattern'
import { AirChecklistView } from './patterns/views/AirChecklist'

export type { AirChecklistProps } from './patterns/views/AirChecklist'

/** Completeness check / Air quality. */
export const AirChecklist = createPattern(AirChecklistView)
