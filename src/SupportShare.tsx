import { createPattern } from './patterns/Pattern'
import { SupportShareView } from './patterns/views/SupportShare'

export type { SupportShareProps } from './patterns/views/SupportShare'

/** Metric breakdown / Support. */
export const SupportShare = createPattern(SupportShareView)
