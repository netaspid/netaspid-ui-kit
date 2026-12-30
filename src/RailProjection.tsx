import { createPattern } from './patterns/Pattern'
import { RailProjectionView } from './patterns/views/RailProjection'

export type { RailProjectionProps } from './patterns/views/RailProjection'

/** Period forecast / The railway. */
export const RailProjection = createPattern(RailProjectionView)
