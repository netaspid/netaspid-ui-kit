import { createPattern } from './patterns/Pattern'
import { AirShareView } from './patterns/views/AirShare'

export type { AirShareProps } from './patterns/views/AirShare'

/** Metric breakdown / Air quality. */
export const AirShare = createPattern(AirShareView)
