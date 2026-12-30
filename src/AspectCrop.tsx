import { createPattern } from './patterns/Pattern'
import { AspectCropView } from './patterns/views/AspectCrop'

export type { AspectCropProps } from './patterns/views/AspectCrop'

/** Frame mask. */
export const AspectCrop = createPattern(AspectCropView)
