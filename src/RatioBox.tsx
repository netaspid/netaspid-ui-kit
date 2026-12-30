import { createPattern } from './patterns/Pattern'
import { RatioBoxView } from './patterns/views/RatioBox'

export type { RatioBoxProps } from './patterns/views/RatioBox'

/** Container of proportions. */
export const RatioBox = createPattern(RatioBoxView)
