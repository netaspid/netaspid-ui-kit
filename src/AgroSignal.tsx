import { createPattern } from './patterns/Pattern'
import { AgroSignalView } from './patterns/views/AgroSignal'

export type { AgroSignalProps } from './patterns/views/AgroSignal'

/** Analytics dashboard / Greenhouses. */
export const AgroSignal = createPattern(AgroSignalView)
