import { createPattern } from './patterns/Pattern'
import { RecordGalleryView } from './patterns/views/RecordGallery'

export type { RecordGalleryProps } from './patterns/views/RecordGallery'

/** Project gallery. */
export const RecordGallery = createPattern(RecordGalleryView)
