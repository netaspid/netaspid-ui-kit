import { createPattern } from './patterns/Pattern'
import { VideoPosterView } from './patterns/views/VideoPoster'

export type { VideoPosterProps } from './patterns/views/VideoPoster'

/** Player screensaver. */
export const VideoPoster = createPattern(VideoPosterView)
