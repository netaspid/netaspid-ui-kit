import { createPattern } from './patterns/Pattern'
import { AirChangesView } from './patterns/views/AirChanges'

export type { AirChangesProps } from './patterns/views/AirChanges'

/** Change preview / Air quality. */
export const AirChanges = createPattern(AirChangesView)
