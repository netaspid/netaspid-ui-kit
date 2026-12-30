# InlineAlert

Hint in the line. `onChange` reports the local control state.

```tsx
import { InlineAlert } from 'netaspid-ui-kit'

export const example = (
  <InlineAlert
    label={"You need to pick a date"}
    options={["warning"]}
    onAction={command => console.log(command)}
    onChange={state => console.log(state)}
  />
)
```
