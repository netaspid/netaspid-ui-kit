import { createPattern } from './patterns/Pattern'
import { DevShareView } from './patterns/views/DevShare'

export type { DevShareProps } from './patterns/views/DevShare'

/** Metric breakdown / Development of software. */
export const DevShare = createPattern(DevShareView)
