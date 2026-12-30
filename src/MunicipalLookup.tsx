import { createPattern } from './patterns/Pattern'
import { MunicipalLookupView } from './patterns/views/MunicipalLookup'

export type { MunicipalLookupProps } from './patterns/views/MunicipalLookup'

/** Item lookup / Urban services. */
export const MunicipalLookup = createPattern(MunicipalLookupView)
