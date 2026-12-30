import { createPattern } from './patterns/Pattern'
import { PortProjectionView } from './patterns/views/PortProjection'

export type { PortProjectionProps } from './patterns/views/PortProjection'

/** Period forecast / Maritime logistics. */
export const PortProjection = createPattern(PortProjectionView)
