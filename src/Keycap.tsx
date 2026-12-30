import { createPattern } from './patterns/Pattern'
import { KeycapView } from './patterns/views/Keycap'

export type { KeycapProps } from './patterns/views/Keycap'

/** Keyboard. */
export const Keycap = createPattern(KeycapView)
