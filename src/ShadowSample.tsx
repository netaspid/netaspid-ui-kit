import { createPattern } from './patterns/Pattern'
import { ShadowSampleView } from './patterns/views/ShadowSample'

export type { ShadowSampleProps } from './patterns/views/ShadowSample'

/** Depth of shadow. */
export const ShadowSample = createPattern(ShadowSampleView)
