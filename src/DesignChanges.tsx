import { createPattern } from './patterns/Pattern'
import { DesignChangesView } from './patterns/views/DesignChanges'

export type { DesignChangesProps } from './patterns/views/DesignChanges'

/** Change preview / Designing. */
export const DesignChanges = createPattern(DesignChangesView)
