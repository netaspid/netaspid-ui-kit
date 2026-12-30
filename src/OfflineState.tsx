import { createPattern } from './patterns/Pattern'
import { OfflineStateView } from './patterns/views/OfflineState'

export type { OfflineStateProps } from './patterns/views/OfflineState'

/** Offline. */
export const OfflineState = createPattern(OfflineStateView)
