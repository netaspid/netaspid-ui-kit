import { createPattern } from './patterns/Pattern'
import { ProcessListView } from './patterns/views/ProcessList'

export type { ProcessListProps } from './patterns/views/ProcessList'

/** Process Manager. */
export const ProcessList = createPattern(ProcessListView)
