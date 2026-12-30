import { createPattern } from './patterns/Pattern'
import { ProbeListView } from './patterns/views/ProbeList'

export type { ProbeListProps } from './patterns/views/ProbeList'

/** Network tests. */
export const ProbeList = createPattern(ProbeListView)
