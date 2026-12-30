import { createPattern } from './patterns/Pattern'
import { FieldSignalView } from './patterns/views/FieldSignal'

export type { FieldSignalProps } from './patterns/views/FieldSignal'

/** Analytics dashboard / On-site service. */
export const FieldSignal = createPattern(FieldSignalView)
