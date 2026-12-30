import { createPattern } from './patterns/Pattern'
import { NameFieldsView } from './patterns/views/NameFields'

export type { NameFieldsProps } from './patterns/views/NameFields'

/** Field of name. */
export const NameFields = createPattern(NameFieldsView)
