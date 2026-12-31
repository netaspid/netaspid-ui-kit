import { Icon } from '../icons/Icon'
import type { FileUploadProps } from './types'
import { useFileUpload } from './useFields'

/** Select local files. */
export function FileUpload(options: FileUploadProps) {
  const { label, ...props } = options
  const { files, inputRef, handleChange } = useFileUpload(options)
  return (
    <label className="ns-file-upload">
      <Icon name="upload" />
      <span>{files.join(', ') || label}</span>
      <input {...props} ref={inputRef} type="file" aria-label={label} onChange={handleChange} />
    </label>
  )
}
