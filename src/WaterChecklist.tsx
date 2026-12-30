import { createPattern } from './patterns/Pattern'
import { WaterChecklistView } from './patterns/views/WaterChecklist'

export type { WaterChecklistProps } from './patterns/views/WaterChecklist'

/** Completeness check / Water supply. */
export const WaterChecklist = createPattern(WaterChecklistView)
