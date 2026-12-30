import { createPattern } from './patterns/Pattern'
import { SizeScaleView } from './patterns/views/SizeScale'

export type { SizeScaleProps } from './patterns/views/SizeScale'

/** Height scale. */
export const SizeScale = createPattern(SizeScaleView)
