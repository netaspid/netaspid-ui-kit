import { createPattern } from './patterns/Pattern'
import { PrintChangesView } from './patterns/views/PrintChanges'

export type { PrintChangesProps } from './patterns/views/PrintChanges'

/** Change preview / Printing. */
export const PrintChanges = createPattern(PrintChangesView)
