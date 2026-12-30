import { createPattern } from './patterns/Pattern'
import { DesignValueFieldView } from './patterns/views/DesignValueField'

export type { DesignValueFieldProps } from './patterns/views/DesignValueField'

/** Baseline deviation / Designing. */
export const DesignValueField = createPattern(DesignValueFieldView)
