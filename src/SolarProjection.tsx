import { createPattern } from './patterns/Pattern'
import { SolarProjectionView } from './patterns/views/SolarProjection'

export type { SolarProjectionProps } from './patterns/views/SolarProjection'

/** Period forecast / Solar power. */
export const SolarProjection = createPattern(SolarProjectionView)
