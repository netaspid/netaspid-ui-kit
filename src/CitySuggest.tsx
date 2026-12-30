import { createPattern } from './patterns/Pattern'
import { CitySuggestView } from './patterns/views/CitySuggest'

export type { CitySuggestProps } from './patterns/views/CitySuggest'

/** Cities’ clues. */
export const CitySuggest = createPattern(CitySuggestView)
