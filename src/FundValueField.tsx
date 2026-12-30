import { createPattern } from './patterns/Pattern'
import { FundValueFieldView } from './patterns/views/FundValueField'

export type { FundValueFieldProps } from './patterns/views/FundValueField'

/** Baseline deviation / Charity. */
export const FundValueField = createPattern(FundValueFieldView)
