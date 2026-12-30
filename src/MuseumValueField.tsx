import { createPattern } from './patterns/Pattern'
import { MuseumValueFieldView } from './patterns/views/MuseumValueField'

export type { MuseumValueFieldProps } from './patterns/views/MuseumValueField'

/** Baseline deviation / Museum funds. */
export const MuseumValueField = createPattern(MuseumValueFieldView)
