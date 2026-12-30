# TextButton

Text button. `onAction` reports the command. `x` tracks activation.

```tsx
import { TextButton } from 'netaspid-ui-kit'

export const example = (
  <TextButton
    label={"Restore"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
