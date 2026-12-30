import { createPattern } from './patterns/Pattern'
import { DimmerView } from './patterns/views/Dimmer'

export type { DimmerProps } from './patterns/views/Dimmer'

/** Brightness of the lamp. */
export const Dimmer = createPattern(DimmerView)
