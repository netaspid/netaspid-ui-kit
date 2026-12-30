import { createPattern } from './patterns/Pattern'
import { WallpaperChooserView } from './patterns/views/WallpaperChooser'

export type { WallpaperChooserProps } from './patterns/views/WallpaperChooser'

/** Background selection. */
export const WallpaperChooser = createPattern(WallpaperChooserView)
