# DismissibleChip

Removable marker. `vals` holds the current input values.

```tsx
import { DismissibleChip } from 'netaspid-ui-kit'

export const example = (
  <DismissibleChip
    label={"Tags"}
    options={["Design","Analytics","Brand brand"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
