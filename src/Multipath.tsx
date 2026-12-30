import { createPattern } from './patterns/Pattern'
import { MultipathView } from './patterns/views/Multipath'

export type { MultipathProps } from './patterns/views/Multipath'

/** Access routes. */
export const Multipath = createPattern(MultipathView)
