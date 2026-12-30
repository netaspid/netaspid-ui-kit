import { createPattern } from './patterns/Pattern'
import { DesignLookupView } from './patterns/views/DesignLookup'

export type { DesignLookupProps } from './patterns/views/DesignLookup'

/** Item lookup / Designing. */
export const DesignLookup = createPattern(DesignLookupView)
