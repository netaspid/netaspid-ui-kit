import { createPattern } from './patterns/Pattern'
import { CargoChecklistView } from './patterns/views/CargoChecklist'

export type { CargoChecklistProps } from './patterns/views/CargoChecklist'

/** Completeness check / Transportation. */
export const CargoChecklist = createPattern(CargoChecklistView)
