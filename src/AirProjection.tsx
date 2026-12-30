import { createPattern } from './patterns/Pattern'
import { AirProjectionView } from './patterns/views/AirProjection'

export type { AirProjectionProps } from './patterns/views/AirProjection'

/** Period forecast / Air quality. */
export const AirProjection = createPattern(AirProjectionView)
