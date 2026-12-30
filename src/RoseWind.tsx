import { createPattern } from './patterns/Pattern'
import { RoseWindView } from './patterns/views/RoseWind'

export type { RoseWindProps } from './patterns/views/RoseWind'

/** The wind rose. */
export const RoseWind = createPattern(RoseWindView)
