import { createPattern } from './patterns/Pattern'
import { MediaChangesView } from './patterns/views/MediaChanges'

export type { MediaChangesProps } from './patterns/views/MediaChanges'

/** Change preview / Media planning. */
export const MediaChanges = createPattern(MediaChangesView)
