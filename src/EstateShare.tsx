import { createPattern } from './patterns/Pattern'
import { EstateShareView } from './patterns/views/EstateShare'

export type { EstateShareProps } from './patterns/views/EstateShare'

/** Metric breakdown / Real estate. */
export const EstateShare = createPattern(EstateShareView)
