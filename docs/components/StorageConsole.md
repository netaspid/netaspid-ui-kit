# StorageConsole

CDS console. `onAction` reports the activated command.

```tsx
import { StorageConsole } from 'netaspid-ui-kit'

export const example = (
  <StorageConsole
    onAction={command => console.log(command)}
  />
)
```
