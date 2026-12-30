import { createPattern } from './patterns/Pattern'
import { PrintProjectionView } from './patterns/views/PrintProjection'

export type { PrintProjectionProps } from './patterns/views/PrintProjection'

/** Period forecast / Printing. */
export const PrintProjection = createPattern(PrintProjectionView)
