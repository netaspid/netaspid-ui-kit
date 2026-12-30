import { createPattern } from './patterns/Pattern'
import { ResultCounterView } from './patterns/views/ResultCounter'

export type { ResultCounterProps } from './patterns/views/ResultCounter'

/** Dynamic number. */
export const ResultCounter = createPattern(ResultCounterView)
