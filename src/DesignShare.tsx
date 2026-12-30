import { createPattern } from './patterns/Pattern'
import { DesignShareView } from './patterns/views/DesignShare'

export type { DesignShareProps } from './patterns/views/DesignShare'

/** Metric breakdown / Designing. */
export const DesignShare = createPattern(DesignShareView)
