import { createPattern } from './patterns/Pattern'
import { SupportLookupView } from './patterns/views/SupportLookup'

export type { SupportLookupProps } from './patterns/views/SupportLookup'

/** Item lookup / Support. */
export const SupportLookup = createPattern(SupportLookupView)
