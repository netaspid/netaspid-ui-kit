import { createPattern } from './patterns/Pattern'
import { SnapLayoutView } from './patterns/views/SnapLayout'

export type { SnapLayoutProps } from './patterns/views/SnapLayout'

/** Window binding. */
export const SnapLayout = createPattern(SnapLayoutView)
