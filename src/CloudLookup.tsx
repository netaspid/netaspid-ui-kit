import { createPattern } from './patterns/Pattern'
import { CloudLookupView } from './patterns/views/CloudLookup'

export type { CloudLookupProps } from './patterns/views/CloudLookup'

/** Item lookup / Cloud resources. */
export const CloudLookup = createPattern(CloudLookupView)
