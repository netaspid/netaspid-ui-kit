import { createPattern } from './patterns/Pattern'
import { FanModesView } from './patterns/views/FanModes'

export type { FanModesProps } from './patterns/views/FanModes'

/** Extract. */
export const FanModes = createPattern(FanModesView)
