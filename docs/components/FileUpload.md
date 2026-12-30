# FileUpload

A labeled native file input. Use `accept` to restrict the file types offered by the picker and `multiple` to allow multiple files. The component shows the selected filenames. Read `event.target.files` in the change handler and handle uploads in the application.

[Props and types](../../src/FileUpload.tsx)

## Usage

```tsx
import { FileUpload } from 'netaspid-ui-kit'

export const example = <FileUpload label="Select files" multiple accept="image/*"
  onChange={event => console.log(Array.from(event.target.files ?? []))} />
```
