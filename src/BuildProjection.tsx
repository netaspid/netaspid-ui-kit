import { createPattern } from './patterns/Pattern'
import { BuildProjectionView } from './patterns/views/BuildProjection'

export type { BuildProjectionProps } from './patterns/views/BuildProjection'

/** Period forecast / Assembling systems. */
export const BuildProjection = createPattern(BuildProjectionView)
