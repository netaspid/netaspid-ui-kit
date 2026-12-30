# ClearableInput

Cleared field. `vals` holds the current input values.

```tsx
import { ClearableInput } from 'netaspid-ui-kit'

export const example = (
  <ClearableInput
    label={"Search"}
    options={["Summer"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
