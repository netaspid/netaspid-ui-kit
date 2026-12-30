import { createPattern } from './patterns/Pattern'
import { HostMappingView } from './patterns/views/HostMapping'

export type { HostMappingProps } from './patterns/views/HostMapping'

/** Access to nodes. */
export const HostMapping = createPattern(HostMappingView)
