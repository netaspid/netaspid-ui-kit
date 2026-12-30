import { createPattern } from './patterns/Pattern'
import { PortStatusActionView } from './patterns/views/PortStatusAction'

export type { PortStatusActionProps } from './patterns/views/PortStatusAction'

/** Status action / Maritime logistics. */
export const PortStatusAction = createPattern(PortStatusActionView)
