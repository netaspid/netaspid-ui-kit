import { createPattern } from './patterns/Pattern'
import { LocaleTriStateCheckboxView } from './patterns/views/LocaleTriStateCheckbox'

export type { LocaleTriStateCheckboxProps } from './patterns/views/LocaleTriStateCheckbox'

/** Review / Translations. */
export const LocaleTriStateCheckbox = createPattern(LocaleTriStateCheckboxView)
