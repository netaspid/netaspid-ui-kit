import { createPattern } from './patterns/Pattern'
import { SupportChangesView } from './patterns/views/SupportChanges'

export type { SupportChangesProps } from './patterns/views/SupportChanges'

/** Change preview / Support. */
export const SupportChanges = createPattern(SupportChangesView)
