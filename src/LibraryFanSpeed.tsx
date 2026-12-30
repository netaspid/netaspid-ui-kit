import { createPattern } from './patterns/Pattern'
import { LibraryFanSpeedView } from './patterns/views/LibraryFanSpeed'

export type { LibraryFanSpeedProps } from './patterns/views/LibraryFanSpeed'

/** Regulator / Library. */
export const LibraryFanSpeed = createPattern(LibraryFanSpeedView)
