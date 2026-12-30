import { createPattern } from './patterns/Pattern'
import { DensityCurveView } from './patterns/views/DensityCurve'

export type { DensityCurveProps } from './patterns/views/DensityCurve'

/** Density curve. */
export const DensityCurve = createPattern(DensityCurveView)
