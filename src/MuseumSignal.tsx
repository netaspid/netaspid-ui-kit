import { createPattern } from './patterns/Pattern'
import { MuseumSignalView } from './patterns/views/MuseumSignal'

export type { MuseumSignalProps } from './patterns/views/MuseumSignal'

/** Analytics dashboard / Museum funds. */
export const MuseumSignal = createPattern(MuseumSignalView)
