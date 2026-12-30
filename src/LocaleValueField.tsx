import { createPattern } from './patterns/Pattern'
import { LocaleValueFieldView } from './patterns/views/LocaleValueField'

export type { LocaleValueFieldProps } from './patterns/views/LocaleValueField'

/** Baseline deviation / Translations. */
export const LocaleValueField = createPattern(LocaleValueFieldView)
