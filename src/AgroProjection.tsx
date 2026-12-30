import { createPattern } from './patterns/Pattern'
import { AgroProjectionView } from './patterns/views/AgroProjection'

export type { AgroProjectionProps } from './patterns/views/AgroProjection'

/** Period forecast / Greenhouses. */
export const AgroProjection = createPattern(AgroProjectionView)
