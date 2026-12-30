import { createPattern } from './patterns/Pattern'
import { BuildLookupView } from './patterns/views/BuildLookup'

export type { BuildLookupProps } from './patterns/views/BuildLookup'

/** Item lookup / Assembling systems. */
export const BuildLookup = createPattern(BuildLookupView)
