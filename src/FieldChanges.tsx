import { createPattern } from './patterns/Pattern'
import { FieldChangesView } from './patterns/views/FieldChanges'

export type { FieldChangesProps } from './patterns/views/FieldChanges'

/** Change preview / On-site service. */
export const FieldChanges = createPattern(FieldChangesView)
