import { createPattern } from './patterns/Pattern'
import { AgroChangesView } from './patterns/views/AgroChanges'

export type { AgroChangesProps } from './patterns/views/AgroChanges'

/** Change preview / Greenhouses. */
export const AgroChanges = createPattern(AgroChangesView)
