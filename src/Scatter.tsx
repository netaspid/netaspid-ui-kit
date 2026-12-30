import { createPattern } from './patterns/Pattern'
import { ScatterView } from './patterns/views/Scatter'

export type { ScatterProps } from './patterns/views/Scatter'

/** Point diagram. */
export const Scatter = createPattern(ScatterView)
