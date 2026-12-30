import { createPattern } from './patterns/Pattern'
import { PrintShareView } from './patterns/views/PrintShare'

export type { PrintShareProps } from './patterns/views/PrintShare'

/** Metric breakdown / Printing. */
export const PrintShare = createPattern(PrintShareView)
