import { createPattern } from './patterns/Pattern'
import { BlindControlView } from './patterns/views/BlindControl'

export type { BlindControlProps } from './patterns/views/BlindControl'

/** Position of curtains. */
export const BlindControl = createPattern(BlindControlView)
