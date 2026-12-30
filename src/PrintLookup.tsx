import { createPattern } from './patterns/Pattern'
import { PrintLookupView } from './patterns/views/PrintLookup'

export type { PrintLookupProps } from './patterns/views/PrintLookup'

/** Item lookup / Printing. */
export const PrintLookup = createPattern(PrintLookupView)
