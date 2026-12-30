import { createPattern } from './patterns/Pattern'
import { PortChangesView } from './patterns/views/PortChanges'

export type { PortChangesProps } from './patterns/views/PortChanges'

/** Change preview / Maritime logistics. */
export const PortChanges = createPattern(PortChangesView)
