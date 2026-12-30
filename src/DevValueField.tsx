import { createPattern } from './patterns/Pattern'
import { DevValueFieldView } from './patterns/views/DevValueField'

export type { DevValueFieldProps } from './patterns/views/DevValueField'

/** Baseline deviation / Development of software. */
export const DevValueField = createPattern(DevValueFieldView)
