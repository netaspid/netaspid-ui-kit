import { createPattern } from './patterns/Pattern'
import { AgroShareView } from './patterns/views/AgroShare'

export type { AgroShareProps } from './patterns/views/AgroShare'

/** Metric breakdown / Greenhouses. */
export const AgroShare = createPattern(AgroShareView)
