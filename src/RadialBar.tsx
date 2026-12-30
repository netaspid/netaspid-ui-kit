import { createPattern } from './patterns/Pattern'
import { RadialBarView } from './patterns/views/RadialBar'

export type { RadialBarProps } from './patterns/views/RadialBar'

/** Radial columns. */
export const RadialBar = createPattern(RadialBarView)
