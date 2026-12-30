import { createPattern } from './patterns/Pattern'
import { StudioStatusActionView } from './patterns/views/StudioStatusAction'

export type { StudioStatusActionProps } from './patterns/views/StudioStatusAction'

/** Status action / Photo studios. */
export const StudioStatusAction = createPattern(StudioStatusActionView)
