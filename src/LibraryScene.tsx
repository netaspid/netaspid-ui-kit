import { createPattern } from './patterns/Pattern'
import { LibrarySceneView } from './patterns/views/LibraryScene'

export type { LibrarySceneProps } from './patterns/views/LibraryScene'

/** Pickup from the fund. */
export const LibraryScene = createPattern(LibrarySceneView)
