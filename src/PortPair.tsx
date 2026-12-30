import { createPattern } from './patterns/Pattern'
import { PortPairView } from './patterns/views/PortPair'

export type { PortPairProps } from './patterns/views/PortPair'

/** Record comparison / Maritime logistics. */
export const PortPair = createPattern(PortPairView)
