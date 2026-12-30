import { createPattern } from './patterns/Pattern'
import { ComboboxView } from './patterns/views/Combobox'

export type { ComboboxProps } from './patterns/views/Combobox'

/** Search field of choice. */
export const Combobox = createPattern(ComboboxView)
