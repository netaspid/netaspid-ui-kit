import { createPattern } from './patterns/Pattern'
import { CableTraceView } from './patterns/views/CableTrace'

export type { CableTraceProps } from './patterns/views/CableTrace'

/** Cable route. */
export const CableTrace = createPattern(CableTraceView)
