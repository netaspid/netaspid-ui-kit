import { createPattern } from './patterns/Pattern'
import { PortLookupView } from './patterns/views/PortLookup'

export type { PortLookupProps } from './patterns/views/PortLookup'

/** Item lookup / Maritime logistics. */
export const PortLookup = createPattern(PortLookupView)
