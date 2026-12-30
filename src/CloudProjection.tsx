import { createPattern } from './patterns/Pattern'
import { CloudProjectionView } from './patterns/views/CloudProjection'

export type { CloudProjectionProps } from './patterns/views/CloudProjection'

/** Period forecast / Cloud resources. */
export const CloudProjection = createPattern(CloudProjectionView)
