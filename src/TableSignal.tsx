import { createPattern } from './patterns/Pattern'
import { TableSignalView } from './patterns/views/TableSignal'

export type { TableSignalProps } from './patterns/views/TableSignal'

/** Analytics dashboard / Restaurant. */
export const TableSignal = createPattern(TableSignalView)
