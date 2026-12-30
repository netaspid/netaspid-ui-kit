import { createPattern } from './patterns/Pattern'
import { PolicyLookupView } from './patterns/views/PolicyLookup'

export type { PolicyLookupProps } from './patterns/views/PolicyLookup'

/** Item lookup / Insurance. */
export const PolicyLookup = createPattern(PolicyLookupView)
