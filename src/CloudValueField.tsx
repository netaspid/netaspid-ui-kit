import { createPattern } from './patterns/Pattern'
import { CloudValueFieldView } from './patterns/views/CloudValueField'

export type { CloudValueFieldProps } from './patterns/views/CloudValueField'

/** Baseline deviation / Cloud resources. */
export const CloudValueField = createPattern(CloudValueFieldView)
