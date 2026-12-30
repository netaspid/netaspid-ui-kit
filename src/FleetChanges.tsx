import { createPattern } from './patterns/Pattern'
import { FleetChangesView } from './patterns/views/FleetChanges'

export type { FleetChangesProps } from './patterns/views/FleetChanges'

/** Change preview / Fleet management. */
export const FleetChanges = createPattern(FleetChangesView)
