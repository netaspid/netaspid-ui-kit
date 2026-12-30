import { createPattern } from './patterns/Pattern'
import { HomeModesView } from './patterns/views/HomeModes'

export type { HomeModesProps } from './patterns/views/HomeModes'

/** House modes. */
export const HomeModes = createPattern(HomeModesView)
