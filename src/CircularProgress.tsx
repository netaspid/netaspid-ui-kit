import { createPattern } from './patterns/Pattern'
import { CircularProgressView } from './patterns/views/CircularProgress'

export type { CircularProgressProps } from './patterns/views/CircularProgress'

/** Concentric objectives. */
export const CircularProgress = createPattern(CircularProgressView)
