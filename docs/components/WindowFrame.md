# WindowFrame

Application window. `onAction` reports the activated command.

```tsx
import { WindowFrame } from 'netaspid-ui-kit'

export const example = (
  <WindowFrame
    onAction={command => console.log(command)}
  />
)
```
