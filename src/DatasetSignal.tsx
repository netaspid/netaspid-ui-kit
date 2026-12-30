import { createPattern } from './patterns/Pattern'
import { DatasetSignalView } from './patterns/views/DatasetSignal'

export type { DatasetSignalProps } from './patterns/views/DatasetSignal'

/** Analytics dashboard / Data markup. */
export const DatasetSignal = createPattern(DatasetSignalView)
