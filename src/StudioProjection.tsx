import { createPattern } from './patterns/Pattern'
import { StudioProjectionView } from './patterns/views/StudioProjection'

export type { StudioProjectionProps } from './patterns/views/StudioProjection'

/** Period forecast / Photo studios. */
export const StudioProjection = createPattern(StudioProjectionView)
