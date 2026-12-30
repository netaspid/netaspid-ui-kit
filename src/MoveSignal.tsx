import { createPattern } from './patterns/Pattern'
import { MoveSignalView } from './patterns/views/MoveSignal'

export type { MoveSignalProps } from './patterns/views/MoveSignal'

/** Analytics dashboard / Relocations. */
export const MoveSignal = createPattern(MoveSignalView)
