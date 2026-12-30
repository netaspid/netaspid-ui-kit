import { createPattern } from './patterns/Pattern'
import { MuseumTriStateCheckboxView } from './patterns/views/MuseumTriStateCheckbox'

export type { MuseumTriStateCheckboxProps } from './patterns/views/MuseumTriStateCheckbox'

/** Review / Museum funds. */
export const MuseumTriStateCheckbox = createPattern(MuseumTriStateCheckboxView)
