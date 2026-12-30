import { createPattern } from './patterns/Pattern'
import { AreaView } from './patterns/views/Area'

export type { AreaProps } from './patterns/views/Area'

/** Area. */
export const Area = createPattern(AreaView)
