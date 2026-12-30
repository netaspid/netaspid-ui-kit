import { createPattern } from './patterns/Pattern'
import { CrosshairView } from './patterns/views/Crosshair'

export type { CrosshairProps } from './patterns/views/Crosshair'

/** Crossroads. */
export const Crosshair = createPattern(CrosshairView)
