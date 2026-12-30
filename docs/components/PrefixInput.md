# PrefixInput

Static prefix. `vals` holds the current input values.

```tsx
import { PrefixInput } from 'netaspid-ui-kit'

export const example = (
  <PrefixInput
    label={"Working area"}
    options={["ui.","studio"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
