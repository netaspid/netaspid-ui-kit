import { createPattern } from './patterns/Pattern'
import { BuildShareView } from './patterns/views/BuildShare'

export type { BuildShareProps } from './patterns/views/BuildShare'

/** Metric breakdown / Assembling systems. */
export const BuildShare = createPattern(BuildShareView)
