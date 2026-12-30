import { createPattern } from './patterns/Pattern'
import { StudioShareView } from './patterns/views/StudioShare'

export type { StudioShareProps } from './patterns/views/StudioShare'

/** Metric breakdown / Photo studios. */
export const StudioShare = createPattern(StudioShareView)
