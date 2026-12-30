import { createPattern } from './patterns/Pattern'
import { SportShareView } from './patterns/views/SportShare'

export type { SportShareProps } from './patterns/views/SportShare'

/** Metric breakdown / Sports clubs. */
export const SportShare = createPattern(SportShareView)
