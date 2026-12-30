import { createPattern } from './patterns/Pattern'
import { PortShareView } from './patterns/views/PortShare'

export type { PortShareProps } from './patterns/views/PortShare'

/** Metric breakdown / Maritime logistics. */
export const PortShare = createPattern(PortShareView)
