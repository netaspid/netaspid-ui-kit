import { createPattern } from './patterns/Pattern'
import { StreamChangesView } from './patterns/views/StreamChanges'

export type { StreamChangesProps } from './patterns/views/StreamChanges'

/** Change preview / Streaming. */
export const StreamChanges = createPattern(StreamChangesView)
