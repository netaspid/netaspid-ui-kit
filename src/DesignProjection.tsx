import { createPattern } from './patterns/Pattern'
import { DesignProjectionView } from './patterns/views/DesignProjection'

export type { DesignProjectionProps } from './patterns/views/DesignProjection'

/** Period forecast / Designing. */
export const DesignProjection = createPattern(DesignProjectionView)
