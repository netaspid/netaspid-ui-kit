# AppShell

Annex frame. `onAction` reports the activated command.

```tsx
import { AppShell } from 'netaspid-ui-kit'

export const example = (
  <AppShell
    onAction={command => console.log(command)}
  />
)
```
