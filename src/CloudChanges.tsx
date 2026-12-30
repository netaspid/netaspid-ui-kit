import { createPattern } from './patterns/Pattern'
import { CloudChangesView } from './patterns/views/CloudChanges'

export type { CloudChangesProps } from './patterns/views/CloudChanges'

/** Change preview / Cloud resources. */
export const CloudChanges = createPattern(CloudChangesView)
