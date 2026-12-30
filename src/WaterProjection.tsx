import { createPattern } from './patterns/Pattern'
import { WaterProjectionView } from './patterns/views/WaterProjection'

export type { WaterProjectionProps } from './patterns/views/WaterProjection'

/** Period forecast / Water supply. */
export const WaterProjection = createPattern(WaterProjectionView)
