import { createPattern } from './patterns/Pattern'
import { MiniMapView } from './patterns/views/MiniMap'

export type { MiniMapProps } from './patterns/views/MiniMap'

/** Canvas navigator. */
export const MiniMap = createPattern(MiniMapView)
