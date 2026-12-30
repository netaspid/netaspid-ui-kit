# UndoRedo

History of change. `onAction` reports the activated command.

```tsx
import { UndoRedo } from 'netaspid-ui-kit'

export const example = (
  <UndoRedo
    onAction={command => console.log(command)}
  />
)
```
