import { createPattern } from './patterns/Pattern'
import { DealValueView } from './patterns/views/DealValue'

export type { DealValueProps } from './patterns/views/DealValue'

/** Amount of transaction. */
export const DealValue = createPattern(DealValueView)
