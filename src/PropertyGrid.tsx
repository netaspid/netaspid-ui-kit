import { createPattern } from './patterns/Pattern'
import { PropertyGridView } from './patterns/views/PropertyGrid'

export type { PropertyGridProps } from './patterns/views/PropertyGrid'

/** Properties of the object. */
export const PropertyGrid = createPattern(PropertyGridView)
