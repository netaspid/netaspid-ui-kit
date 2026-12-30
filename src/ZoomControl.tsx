import { createPattern } from './patterns/Pattern'
import { ZoomControlView } from './patterns/views/ZoomControl'

export type { ZoomControlProps } from './patterns/views/ZoomControl'

/** Scale of the canvas. */
export const ZoomControl = createPattern(ZoomControlView)
