import { createPattern } from './patterns/Pattern'
import { GrantLookupView } from './patterns/views/GrantLookup'

export type { GrantLookupProps } from './patterns/views/GrantLookup'

/** Item lookup / Grants. */
export const GrantLookup = createPattern(GrantLookupView)
