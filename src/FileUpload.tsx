import { useState, type ComponentPropsWithRef } from 'react'
import { Icon } from './Icon'
export interface FileUploadProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'value'> {
  label: string
}
export function FileUpload({ label, onChange, ...props }: FileUploadProps) {
  const [files, setFiles] = useState<string[]>([])
  return (
    <label className="ns-file-upload">
      <Icon name="upload" />
      <span>{files.join(', ') || label}</span>
      <input {...props} type="file" aria-label={label} onChange={event => {
        setFiles(Array.from(event.target.files ?? [], file => file.name))
        onChange?.(event)
      }} />
    </label>
  )
}
