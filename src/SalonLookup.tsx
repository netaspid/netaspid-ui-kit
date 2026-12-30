import { createPattern } from './patterns/Pattern'
import { SalonLookupView } from './patterns/views/SalonLookup'

export type { SalonLookupProps } from './patterns/views/SalonLookup'

/** Item lookup / Salons and services. */
export const SalonLookup = createPattern(SalonLookupView)
