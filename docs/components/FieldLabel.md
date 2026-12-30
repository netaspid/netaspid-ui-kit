# FieldLabel

Signature with explanation. `vals` holds the current input values.

```tsx
import { FieldLabel } from 'netaspid-ui-kit'

export const example = (
  <FieldLabel
    label={"Object code"}
    options={["Just the numbers"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
