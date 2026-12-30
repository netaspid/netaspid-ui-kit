# WorkspaceStudio

Interface profiles. `onChange` reports `id`, `items`. `onExport` receives the file name, content and MIME type.

```tsx
import { WorkspaceStudio } from 'netaspid-ui-kit'

export const example = (
  <WorkspaceStudio
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```
