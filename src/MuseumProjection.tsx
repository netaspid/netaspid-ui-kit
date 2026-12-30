import { createPattern } from './patterns/Pattern'
import { MuseumProjectionView } from './patterns/views/MuseumProjection'

export type { MuseumProjectionProps } from './patterns/views/MuseumProjection'

/** Period forecast / Museum funds. */
export const MuseumProjection = createPattern(MuseumProjectionView)
