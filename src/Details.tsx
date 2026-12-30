import { createPattern } from './patterns/Pattern'
import { DetailsView } from './patterns/views/Details'

export type { DetailsProps } from './patterns/views/Details'

/** Records inspector. */
export const Details = createPattern(DetailsView)
