import { createPattern } from './patterns/Pattern'
import { BuildChangesView } from './patterns/views/BuildChanges'

export type { BuildChangesProps } from './patterns/views/BuildChanges'

/** Change preview / Assembling systems. */
export const BuildChanges = createPattern(BuildChangesView)
