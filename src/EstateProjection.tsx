import { createPattern } from './patterns/Pattern'
import { EstateProjectionView } from './patterns/views/EstateProjection'

export type { EstateProjectionProps } from './patterns/views/EstateProjection'

/** Period forecast / Real estate. */
export const EstateProjection = createPattern(EstateProjectionView)
