# DragDrop

Sorting by drag and drop. `onAction` reports the activated command.

```tsx
import { DragDrop } from 'netaspid-ui-kit'

export const example = (
  <DragDrop
    onAction={command => console.log(command)}
  />
)
```
