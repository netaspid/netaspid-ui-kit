import { createPattern } from './patterns/Pattern'
import { MediaLibraryView } from './patterns/views/MediaLibrary'

export type { MediaLibraryProps } from './patterns/views/MediaLibrary'

/** Mediatheque. */
export const MediaLibrary = createPattern(MediaLibraryView)
