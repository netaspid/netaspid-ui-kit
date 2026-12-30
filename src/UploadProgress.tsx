import { createPattern } from './patterns/Pattern'
import { UploadProgressView } from './patterns/views/UploadProgress'

export type { UploadProgressProps } from './patterns/views/UploadProgress'

/** Progress of shipment. */
export const UploadProgress = createPattern(UploadProgressView)
