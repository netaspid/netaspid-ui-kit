# FileUpload

File picker with optional `accept` and `multiple`. Read the selection from `event.target.files`.

```tsx
import { FileUpload } from 'netaspid-ui-kit'

export const example = <FileUpload label="Select files" multiple accept="image/*"
  onChange={event => console.log(Array.from(event.target.files ?? []))} />
```
