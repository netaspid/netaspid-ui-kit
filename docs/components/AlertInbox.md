# AlertInbox

Signal queue. `onAction` reports the activated command.

```tsx
import { AlertInbox } from 'netaspid-ui-kit'

export const example = (
  <AlertInbox
    onAction={command => console.log(command)}
  />
)
```
