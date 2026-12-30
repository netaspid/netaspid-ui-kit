import { createPattern } from './patterns/Pattern'
import { ResourceMatrixView } from './patterns/views/ResourceMatrix'

export type { ResourceMatrixProps } from './patterns/views/ResourceMatrix'

/** Team loading. */
export const ResourceMatrix = createPattern(ResourceMatrixView)
