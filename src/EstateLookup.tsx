import { createPattern } from './patterns/Pattern'
import { EstateLookupView } from './patterns/views/EstateLookup'

export type { EstateLookupProps } from './patterns/views/EstateLookup'

/** Item lookup / Real estate. */
export const EstateLookup = createPattern(EstateLookupView)
