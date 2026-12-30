import { createPattern } from './patterns/Pattern'
import { FileDropzoneView } from './patterns/views/FileDropzone'

export type { FileDropzoneProps } from './patterns/views/FileDropzone'

/** Loading area. */
export const FileDropzone = createPattern(FileDropzoneView)
