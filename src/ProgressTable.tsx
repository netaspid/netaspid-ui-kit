import { createPattern } from './patterns/Pattern'
import { ProgressTableView } from './patterns/views/ProgressTable'

export type { ProgressTableProps } from './patterns/views/ProgressTable'

/** Table of implementation. */
export const ProgressTable = createPattern(ProgressTableView)
