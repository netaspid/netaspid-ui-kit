import { createPattern } from './patterns/Pattern'
import { PresenceDotView } from './patterns/views/PresenceDot'

export type { PresenceDotProps } from './patterns/views/PresenceDot'

/** Presence. */
export const PresenceDot = createPattern(PresenceDotView)
