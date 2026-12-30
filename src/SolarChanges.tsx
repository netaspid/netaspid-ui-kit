import { createPattern } from './patterns/Pattern'
import { SolarChangesView } from './patterns/views/SolarChanges'

export type { SolarChangesProps } from './patterns/views/SolarChanges'

/** Change preview / Solar power. */
export const SolarChanges = createPattern(SolarChangesView)
