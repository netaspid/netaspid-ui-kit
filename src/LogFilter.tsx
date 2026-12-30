import { createPattern } from './patterns/Pattern'
import { LogFilterView } from './patterns/views/LogFilter'

export type { LogFilterProps } from './patterns/views/LogFilter'

/** Log filter. */
export const LogFilter = createPattern(LogFilterView)
