import { createPattern } from './patterns/Pattern'
import { AssetThumbnailView } from './patterns/views/AssetThumbnail'

export type { AssetThumbnailProps } from './patterns/views/AssetThumbnail'

/** Miniature material. */
export const AssetThumbnail = createPattern(AssetThumbnailView)
