import { createPattern } from './patterns/Pattern'
import { DevProjectionView } from './patterns/views/DevProjection'

export type { DevProjectionProps } from './patterns/views/DevProjection'

/** Period forecast / Development of software. */
export const DevProjection = createPattern(DevProjectionView)
