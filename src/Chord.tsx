import { createPattern } from './patterns/Pattern'
import { ChordView } from './patterns/views/Chord'

export type { ChordProps } from './patterns/views/Chord'

/** Circular connections. */
export const Chord = createPattern(ChordView)
