import { createPattern } from './patterns/Pattern'
import { SurfaceLayerView } from './patterns/views/SurfaceLayer'

export type { SurfaceLayerProps } from './patterns/views/SurfaceLayer'

/** Surface layer. */
export const SurfaceLayer = createPattern(SurfaceLayerView)
