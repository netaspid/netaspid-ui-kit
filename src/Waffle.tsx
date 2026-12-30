import { createPattern } from './patterns/Pattern'
import { WaffleView } from './patterns/views/Waffle'

export type { WaffleProps } from './patterns/views/Waffle'

/** Cellular lobe. */
export const Waffle = createPattern(WaffleView)
