import { createPattern } from './patterns/Pattern'
import { RailChangesView } from './patterns/views/RailChanges'

export type { RailChangesProps } from './patterns/views/RailChanges'

/** Change preview / The railway. */
export const RailChanges = createPattern(RailChangesView)
