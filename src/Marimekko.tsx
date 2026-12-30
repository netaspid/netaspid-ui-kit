import { createPattern } from './patterns/Pattern'
import { MarimekkoView } from './patterns/views/Marimekko'

export type { MarimekkoProps } from './patterns/views/Marimekko'

/** Category shares. */
export const Marimekko = createPattern(MarimekkoView)
