import { createPattern } from './patterns/Pattern'
import { ReturnsChangesView } from './patterns/views/ReturnsChanges'

export type { ReturnsChangesProps } from './patterns/views/ReturnsChanges'

/** Change preview / Reverse logistics. */
export const ReturnsChanges = createPattern(ReturnsChangesView)
