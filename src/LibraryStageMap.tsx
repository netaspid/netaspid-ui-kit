import { createPattern } from './patterns/Pattern'
import { LibraryStageMapView } from './patterns/views/LibraryStageMap'

export type { LibraryStageMapProps } from './patterns/views/LibraryStageMap'

/** Transition matrix / Library. */
export const LibraryStageMap = createPattern(LibraryStageMapView)
