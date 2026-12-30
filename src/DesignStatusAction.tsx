import { createPattern } from './patterns/Pattern'
import { DesignStatusActionView } from './patterns/views/DesignStatusAction'

export type { DesignStatusActionProps } from './patterns/views/DesignStatusAction'

/** Status action / Designing. */
export const DesignStatusAction = createPattern(DesignStatusActionView)
