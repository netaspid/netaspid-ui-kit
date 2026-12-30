import { createPattern } from './patterns/Pattern'
import { SunburstView } from './patterns/views/Sunburst'

export type { SunburstProps } from './patterns/views/Sunburst'

/** Rings of hierarchy. */
export const Sunburst = createPattern(SunburstView)
