import { createPattern } from './patterns/Pattern'
import { FieldLookupView } from './patterns/views/FieldLookup'

export type { FieldLookupProps } from './patterns/views/FieldLookup'

/** Item lookup / On-site service. */
export const FieldLookup = createPattern(FieldLookupView)
