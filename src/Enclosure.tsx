import { createPattern } from './patterns/Pattern'
import { EnclosureView } from './patterns/views/Enclosure'

export type { EnclosureProps } from './patterns/views/Enclosure'

/** Disk shelf. */
export const Enclosure = createPattern(EnclosureView)
