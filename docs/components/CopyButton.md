# CopyButton

Copying the value. `onAction` reports the command. `x` tracks activation.

```tsx
import { CopyButton } from 'netaspid-ui-kit'

export const example = (
  <CopyButton
    label={"INV-30482"}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
