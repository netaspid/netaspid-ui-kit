# DashboardStudio

Dashboard designer. `onChange` reports `past`, `future`, `values`, `period`. `onExport` receives the file name, content and MIME type. `series` supplies read and write values.

```tsx
import { DashboardStudio } from 'netaspid-ui-kit'

export const example = (
  <DashboardStudio
    series={{ read: [10, 20, 15], write: [5, 8, 6] }}
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```
