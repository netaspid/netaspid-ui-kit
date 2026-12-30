import { createPattern } from './patterns/Pattern'
import { RentalChecklistView } from './patterns/views/RentalChecklist'

export type { RentalChecklistProps } from './patterns/views/RentalChecklist'

/** Completeness check / Rental of equipment. */
export const RentalChecklist = createPattern(RentalChecklistView)
