import { createPattern } from './patterns/Pattern'
import { MuseumChecklistView } from './patterns/views/MuseumChecklist'

export type { MuseumChecklistProps } from './patterns/views/MuseumChecklist'

/** Completeness check / Museum funds. */
export const MuseumChecklist = createPattern(MuseumChecklistView)
