import type { UploadProgressProps } from './types'

export function invalidUploads(files: UploadProgressProps['files']) {
  return (
    new Set(files.map((item) => item.id)).size !== files.length ||
    files.some(
      (item) =>
        !Number.isSafeInteger(item.bytes) ||
        !Number.isSafeInteger(item.total) ||
        item.total < 0 ||
        item.bytes < 0 ||
        item.bytes > item.total,
    )
  )
}
