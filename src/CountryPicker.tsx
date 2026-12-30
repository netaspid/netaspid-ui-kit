import { createPattern } from './patterns/Pattern'
import { CountryPickerView } from './patterns/views/CountryPicker'

export type { CountryPickerProps } from './patterns/views/CountryPicker'

/** Choice of country. */
export const CountryPicker = createPattern(CountryPickerView)
