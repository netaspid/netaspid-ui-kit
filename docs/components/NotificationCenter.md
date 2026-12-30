# NotificationCenter

Notification centre. `onAction` reports the activated command.

```tsx
import { NotificationCenter } from 'netaspid-ui-kit'

export const example = (
  <NotificationCenter
    onAction={command => console.log(command)}
  />
)
```
