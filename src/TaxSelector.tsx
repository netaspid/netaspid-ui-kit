import { createPattern } from './patterns/Pattern'
import { TaxSelectorView } from './patterns/views/TaxSelector'

export type { TaxSelectorProps } from './patterns/views/TaxSelector'

/** A bet on a model. */
export const TaxSelector = createPattern(TaxSelectorView)
