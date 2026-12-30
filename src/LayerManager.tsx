import { createPattern } from './patterns/Pattern'
import { LayerManagerView } from './patterns/views/LayerManager'

export type { LayerManagerProps } from './patterns/views/LayerManager'

/** Canvas layers. */
export const LayerManager = createPattern(LayerManagerView)
