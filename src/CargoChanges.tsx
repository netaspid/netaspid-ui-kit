import { createPattern } from './patterns/Pattern'
import { CargoChangesView } from './patterns/views/CargoChanges'

export type { CargoChangesProps } from './patterns/views/CargoChanges'

/** Change preview / Transportation. */
export const CargoChanges = createPattern(CargoChangesView)
