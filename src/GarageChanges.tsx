import { createPattern } from './patterns/Pattern'
import { GarageChangesView } from './patterns/views/GarageChanges'

export type { GarageChangesProps } from './patterns/views/GarageChanges'

/** Change preview / Autoservice. */
export const GarageChanges = createPattern(GarageChangesView)
