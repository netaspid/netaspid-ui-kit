import { createPattern } from './patterns/Pattern'
import { SolarChecklistView } from './patterns/views/SolarChecklist'

export type { SolarChecklistProps } from './patterns/views/SolarChecklist'

/** Completeness check / Solar power. */
export const SolarChecklist = createPattern(SolarChecklistView)
