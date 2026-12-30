import { createPattern } from './patterns/Pattern'
import { GrantSignalView } from './patterns/views/GrantSignal'

export type { GrantSignalProps } from './patterns/views/GrantSignal'

/** Analytics dashboard / Grants. */
export const GrantSignal = createPattern(GrantSignalView)
