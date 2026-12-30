import { createPattern } from './patterns/Pattern'
import { RadarView } from './patterns/views/Radar'

export type { RadarProps } from './patterns/views/Radar'

/** Skills profile. */
export const Radar = createPattern(RadarView)
