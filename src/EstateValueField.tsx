import { createPattern } from './patterns/Pattern'
import { EstateValueFieldView } from './patterns/views/EstateValueField'

export type { EstateValueFieldProps } from './patterns/views/EstateValueField'

/** Baseline deviation / Real estate. */
export const EstateValueField = createPattern(EstateValueFieldView)
