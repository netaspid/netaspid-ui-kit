# ErrorState

Mistake. `onAction` reports the activated command.

```tsx
import { ErrorState } from 'netaspid-ui-kit'

export const example = (
  <ErrorState
    onAction={command => console.log(command)}
  />
)
```
