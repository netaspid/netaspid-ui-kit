import { createPattern } from './patterns/Pattern'
import { CumulativeFlowView } from './patterns/views/CumulativeFlow'

export type { CumulativeFlowProps } from './patterns/views/CumulativeFlow'

/** Accumulated flow. */
export const CumulativeFlow = createPattern(CumulativeFlowView)
