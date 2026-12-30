import { createPattern } from './patterns/Pattern'
import { PrintValueFieldView } from './patterns/views/PrintValueField'

export type { PrintValueFieldProps } from './patterns/views/PrintValueField'

/** Baseline deviation / Printing. */
export const PrintValueField = createPattern(PrintValueFieldView)
