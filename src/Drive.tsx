import { createPattern } from './patterns/Pattern'
import { DriveView } from './patterns/views/Drive'

export type { DriveProps } from './patterns/views/Drive'

/** Disc. */
export const Drive = createPattern(DriveView)
