import { createPattern } from './patterns/Pattern'
import { RailShareView } from './patterns/views/RailShare'

export type { RailShareProps } from './patterns/views/RailShare'

/** Metric breakdown / The railway. */
export const RailShare = createPattern(RailShareView)
