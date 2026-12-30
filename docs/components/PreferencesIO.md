# PreferencesIO

Profile settings. `onAction` reports the activated command. `onExport` receives the file name, content and MIME type.

```tsx
import { PreferencesIO } from 'netaspid-ui-kit'

export const example = (
  <PreferencesIO
    onAction={command => console.log(command)}
    onExport={file => console.log(file.name, file.type, file.content)}
    onChange={state => console.log(state)}
  />
)
```
